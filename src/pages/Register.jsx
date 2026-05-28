import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createOne, endpoints } from '../services/api'

export default function Register() {
  const [form, setForm]         = useState({ nombre: '', correo: '', documento: '', password: '' })
  const [error, setError]       = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleRegister() {
    setError('')
    if (!form.nombre || !form.correo || !form.documento || !form.password) {
      setError('Por favor completa todos los campos.')
      return
    }
    setCargando(true)
    try {
      await createOne(endpoints.estudiantes, form)
      navigate('/')
    } catch {
      setError('No se pudo registrar. Intenta de nuevo.')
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

        <h1 className="text-2xl font-bold text-gray-800 text-center mb-8">
          Registro de Estudiante
        </h1>

        {['nombre', 'correo', 'documento', 'password'].map(campo => (
          <div key={campo} className="mb-4">
            <label className="block text-sm font-semibold text-gray-600 mb-1 capitalize">
              {campo === 'password' ? 'Contraseña' : campo.charAt(0).toUpperCase() + campo.slice(1)}
            </label>
            <input
              name={campo}
              type={campo === 'password' ? 'password' : 'text'}
              value={form[campo]}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#E8007D]"
              placeholder={campo === 'correo' ? 'correo@cesde.edu.co' : ''}
            />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          onClick={handleRegister}
          disabled={cargando}
          className="w-full bg-[#E8007D] hover:bg-[#c4006a] text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60 mt-2"
        >
          {cargando ? 'Registrando...' : 'Registrarse'}
        </button>

        <p className="text-center text-sm text-gray-400 mt-6">
          Ya tienes cuenta?{' '}
          <Link to="/" className="text-[#E8007D] font-semibold hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
