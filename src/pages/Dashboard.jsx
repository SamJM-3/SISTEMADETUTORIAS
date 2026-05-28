import { Outlet, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { getLocalStorage } from '../helpers/localStorage'

export default function Dashboard() {
  const usuario = getLocalStorage('usuario')
  if (!usuario) return <Navigate to="/" replace />

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}