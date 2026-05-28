import { useNavigate } from 'react-router-dom'

const TUTORIAS = [
  { id: 1, materia: 'Matematicas',  fecha: '25/04/2024 - 10:30 a.m', persona: 'Juan Pérez',    estado: 'En progreso', color: 'bg-blue-100 text-blue-700' },
  { id: 2, materia: 'Inglés',       fecha: '27/04/2024 - 02:00 p.m', persona: 'María López',   estado: 'Pendiente',   color: 'bg-yellow-100 text-yellow-700' },
  { id: 3, materia: 'Programación', fecha: '20/04/2024 - 09:00 a.m', persona: 'Andrés Ríos',   estado: 'Finalizada',  color: 'bg-green-100 text-green-700' },
]

export default function Tutorias() {
  const navigate = useNavigate()

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#E8007D] mb-6">Mis Tutorías</h2>

      {TUTORIAS.map(t => (
        <div
          key={t.id}
          className="bg-white rounded-xl shadow-sm p-5 mb-4 flex items-center gap-5 border-l-4 border-[#E8007D]"
        >
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800">{t.materia}</h3>
            <p className="text-sm text-gray-500 mt-1">Fecha: {t.fecha} — Persona: {t.persona}</p>
          </div>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${t.color}`}>
            {t.estado}
          </span>
          {t.estado === 'En progreso' && (
            <button
              onClick={() => navigate('/dashboard/mensajes')}
              className="bg-[#E8007D] hover:bg-[#c4006a] text-white text-sm px-4 py-2 rounded-lg transition"
            >
              Finalizar
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
