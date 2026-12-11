import { useEffect, useRef, useState, useCallback } from 'react'
import type { AthleteRanking, RoomStateMessage, VoiceMessage } from '../types/raceflow'
import { getRoomStateStatus } from '../api/rooms'

const MAX_RECONNECT_ATTEMPTS = 5
const RECONNECT_DELAY_MS = 3000

export function useWebSocket(roomCode: string, token: string) {
  const [ranking, setRanking] = useState<AthleteRanking[]>([])
  const [connected, setConnected] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const attemptsRef = useRef(0)
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const closedByClientRef = useRef(false)
  const connectedRef = useRef(false)
  // True once the server has refused this user for this room (not a member).
  const [forbidden, setForbidden] = useState(false)

  useEffect(() => {
    // Allowlist validation: room codes are exactly 6 alphanumeric chars and
    // tokens are JWTs (base64url segments); anything else never reaches the URL.
    if (!/^[A-Za-z0-9]{8}$/.test(roomCode) || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(token)) return

    closedByClientRef.current = false
    setForbidden(false)
    // The previous socket's close event is ignored once it is replaced, so its
    // connection state must be reset here: otherwise a rejected handshake in
    // the new room looks like a dropped connection and is retried first.
    connectedRef.current = false
    attemptsRef.current = 0
    setConnected(false)

    const connect = () => {
      const base = import.meta.env.VITE_WS_URL
      const ws = new WebSocket(
        `${base}/ws/room/${encodeURIComponent(roomCode)}?token=${encodeURIComponent(token)}`,
      )
      wsRef.current = ws

      ws.onopen = () => {
        attemptsRef.current = 0
        connectedRef.current = true
        setConnected(true)
      }

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data) as RoomStateMessage | VoiceMessage
          if (data.type === 'ROOM_STATE') {
            setRanking(data.ranking)
          } else if (data.type.startsWith('VOICE_')) {
            window.dispatchEvent(new CustomEvent('raceflow:voice', { detail: data }))
          }
        } catch (err) {
          console.error('Failed to parse WS message', err)
        }
      }

      const scheduleReconnect = () => {
        if (closedByClientRef.current) return
        if (attemptsRef.current < MAX_RECONNECT_ATTEMPTS) {
          attemptsRef.current += 1
          reconnectTimerRef.current = setTimeout(connect, RECONNECT_DELAY_MS)
        }
      }

      // A socket replaced by a newer one (room or token changed) must not touch
      // the shared state, which now belongs to the current socket.
      const isCurrent = () => wsRef.current === ws && !closedByClientRef.current

      ws.onclose = () => {
        if (wsRef.current !== ws) return
        const wasOpen = connectedRef.current
        connectedRef.current = false
        setConnected(false)
        if (closedByClientRef.current) return
        if (wasOpen) {
          scheduleReconnect()
          return
        }
        // Browsers hide the handshake status, so a rejected handshake looks
        // like a network drop. Ask the REST endpoint, which applies the same
        // membership rule: a 403 will not change by retrying.
        getRoomStateStatus(roomCode).then(status => {
          if (!isCurrent()) return
          if (status === 403) {
            setForbidden(true)
          } else {
            scheduleReconnect()
          }
        }).catch(() => {
          if (isCurrent()) scheduleReconnect()
        })
      }

      ws.onerror = (err) => {
        console.error('WebSocket error', err)
      }
    }

    connect()

    return () => {
      closedByClientRef.current = true
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current)
      wsRef.current?.close()
    }
  }, [roomCode, token])

  const sendPosition = useCallback((lat: number, lng: number) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'POSITION', latitude: lat, longitude: lng }))
    }
  }, [])

  const sendVoiceSignal = useCallback((payload: Record<string, unknown>) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload))
    }
  }, [])

  return { ranking, sendPosition, sendVoiceSignal, connected, forbidden }
}
