import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login   from './pages/Login'
import Salas   from './pages/Salas'
import Amigos  from './pages/Amigos'
import Mapa    from './pages/Mapa'
import Ranking from './pages/Ranking'
import { Privacidad, Terminos, Cookies } from './pages/Legal'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"              element={<Landing />} />
        <Route path="/login"         element={<Login />} />
        <Route path="/salas"         element={<Salas />} />
        <Route path="/amigos"        element={<Amigos />} />
        <Route path="/sala/:id/mapa" element={<Mapa />} />
        <Route path="/sala/:id/ranking" element={<Ranking />} />
        <Route path="/privacidad"    element={<Privacidad />} />
        <Route path="/terminos"      element={<Terminos />} />
        <Route path="/cookies"       element={<Cookies />} />
      </Routes>
    </BrowserRouter>
  )
}
