import type { CreateRoomResponse, JoinRoomResponse } from '../types/raceflow'

const BASE = import.meta.env.VITE_API_RT

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('raceflow_token')}`,
  'Content-Type': 'application/json',
})

export const createRoom = (name: string): Promise<CreateRoomResponse> =>
  fetch(`${BASE}/rooms/create`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ name }),
  }).then(r => { if (!r.ok) throw r; return r.json() })

// Only the HTTP status matters to the caller: 403 means the user has not
// joined this room. Network failures and timeouts resolve to 0. The timeout
// matters: the caller only retries the WebSocket once this settles, so a
// stalled request would block reconnection after an outage.
const ROOM_STATE_PROBE_TIMEOUT_MS = 5000

export const getRoomStateStatus = (roomCode: string): Promise<number> =>
  fetch(`${BASE}/rooms/${encodeURIComponent(roomCode)}/state`, {
    headers: authHeader(),
    signal: AbortSignal.timeout(ROOM_STATE_PROBE_TIMEOUT_MS),
  }).then(r => r.status, () => 0)

export const joinRoom = (roomCode: string, name: string): Promise<JoinRoomResponse> =>
  fetch(`${BASE}/rooms/join`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ roomCode, name }),
  }).then(r => { if (!r.ok) throw r; return r.json() })
