import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'

const AdminDashboard = () => (
  <div className="min-h-screen bg-zinc-950 text-amber-500 p-10 font-bold text-2xl">
    Painel Master - Bem-vindo!
  </div>
)

const BarberPanel = () => (
  <div className="min-h-screen bg-zinc-950 text-white p-10 font-bold text-2xl">
    Painel do Barbeiro - Suas Agendas
  </div>
)

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/painel-barbeiro" element={<BarberPanel />} />
    </Routes>
  )
}

export default App
