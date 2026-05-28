import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { saveLocalStorage } from '../helpers/localStorage'
import { getAll, endpoints } from '../services/api'

export default function Login() {
  const [correo, setCorreo]     = useState('')
  const [password, setPassword] = useState('')
  const [rol, setRol]           = useState('estudiante')
  const [error, setError]       = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  async function handleLogin() {
    setError('')
    if (!correo || !password) {
      setError('Por favor completa todos los campos.')
      return
    }
    setCargando(true)
    try {
      const usuarios = await getAll(endpoints.estudiantes)
      const usuario = usuarios.find(
        u => u.correo === correo && u.password === password
      )
      if (usuario) {
        saveLocalStorage('usuario', { ...usuario, rol })
        navigate(rol === 'tutor' ? '/dashboard/menu-tutor' : '/dashboard/menu-estudiante')
      } else {
        setError('Correo o contraseña incorrectos.')
      }
    } catch {
      setError('No se pudo conectar al servidor.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="bg-[#E8007D] text-white font-bold text-2xl px-6 py-3 rounded-xl">
            CESDE
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 text-center mb-1">
          Sistema de Tutorías
        </h1>
        <p className="text-gray-400 text-sm text-center mb-8">
          Ingresa con tu cuenta institucional
        </p>

        <label className="block text-sm font-semibold text-gray-600 mb-1">
          Correo electrónico
        </label>
        <input
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#E8007D]"
          placeholder="correo@cesde.edu.co"
          value={correo}
          onChange={e => setCorreo(e.target.value)}
        />

        <label className="block text-sm font-semibold text-gray-600 mb-1">
          Contraseña
        </label>
        <input
          type="password"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#E8007D]"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />

        <label className="block text-sm font-semibold text-gray-600 mb-1">Rol</label>
        <div className="flex gap-6 mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio" name="rol" value="tutor"
              checked={rol === 'tutor'}
              onChange={() => setRol('tutor')}
              className="accent-[#E8007D]"
            />
            <span className="text-sm">Tutor</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio" name="rol" value="estudiante"
              checked={rol === 'estudiante'}
              onChange={() => setRol('estudiante')}
              className="accent-[#E8007D]"
            />
            <span className="text-sm">Estudiante</span>
          </label>
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          onClick={handleLogin}
          disabled={cargando}
          className="w-full bg-[#E8007D] hover:bg-[#c4006a] text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60"
        >
          {cargando ? 'Verificando...' : 'Ingresar'}
        </button>

        <p className="text-center text-sm text-gray-400 mt-6">
          No tienes cuenta?{' '}
          <Link to="/register" className="text-[#E8007D] font-semibold hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  )
}
