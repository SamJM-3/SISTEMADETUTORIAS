import { Link } from 'react-router-dom'
import { getLocalStorage } from '../helpers/localStorage'

export default function MenuEstudiante() {
  const usuario = getLocalStorage('usuario')

  return (
    <div>
      <div className="bg-[#E8007D] rounded-2xl text-white p-8 mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-1">Bienvenido, {usuario?.nombre}</h2>
          <p className="text-white/75">Agenda tutorías, consulta tu calendario y mensajes.</p>
        </div>
      </div>
      

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Tutoría próxima',       valor: 1 },
          { label: 'Tutorías completadas',  valor: 4 },
          { label: 'Calificación promedio', valor: '4.8' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-[#E8007D]">
            <p className="text-3xl font-bold text-[#E8007D]">{stat.valor}</p>
            <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { to: '/dashboard/mensajes', label: 'Ir a Mensajes' },
          { to: '/dashboard/tutorias', label: 'Mis Tutorías' },
        ].map(card => (
          <Link
            key={card.to}
            to={card.to}
            className="bg-white rounded-xl shadow-sm p-8 text-center text-[#E8007D] font-semibold text-lg border-2 border-transparent hover:border-[#E8007D] transition"
          >
            {card.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
