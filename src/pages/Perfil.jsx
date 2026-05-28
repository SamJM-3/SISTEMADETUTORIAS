import { useState } from 'react'
import { getLocalStorage } from '../helpers/localStorage'

export default function Perfil() {
  const usuario = getLocalStorage('usuario')
  const esTutor = usuario?.rol === 'tutor'

  const [form, setForm] = useState({
    nombre:        usuario?.nombre || '',
    correo:        usuario?.correo || '',
    especialidad:  esTutor ? 'Matematicas, Calculo' : 'Analisis de Sistemas',
    disponibilidad: 'Lunes a Viernes 8am - 5pm',
    descripcion:   esTutor ? 'Tutor con experiencia en ciencias exactas.' : 'Estudiante semestre 3.',
  })
  const [guardado, setGuardado] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleGuardar() {
    setGuardado(true)
    setTimeout(() => setGuardado(false), 3000)
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-5 pb-6 border-b border-gray-200 mb-6">
        <div className="w-20 h-20 rounded-full bg-pink-100 border-4 border-[#E8007D] flex items-center justify-center text-4xl">
         {usuario?.nombre?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{usuario?.nombre}</h2>
          <p className="text-gray-400 text-sm capitalize">{usuario?.rol}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[
          { label: 'Nombre completo',  name: 'nombre' },
          { label: 'Correo',           name: 'correo' },
          { label: esTutor ? 'Especialidad' : 'Carrera', name: 'especialidad' },
          { label: 'Disponibilidad',   name: 'disponibilidad' },
        ].map(campo => (
          <div key={campo.name}>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              {campo.label}
            </label>
            <input
              name={campo.name}
              value={form[campo.name]}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8007D]"
            />
          </div>
        ))}

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
            Descripcion
          </label>
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8007D] resize-none"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={handleGuardar}
          className="bg-[#E8007D] hover:bg-[#c4006a] text-white font-semibold px-6 py-2 rounded-lg transition"
        >
          Guardar cambios
        </button>
        {guardado && <p className="text-green-500 text-sm self-center">Cambios guardados correctamente.</p>}
      </div>
    </div>
  )
}
