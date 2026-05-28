import { useNavigate, NavLink } from 'react-router-dom'
import { removeLocalStorage, getLocalStorage } from '../helpers/localStorage'

export default function Navbar() {
  const navigate = useNavigate()
  const usuario = getLocalStorage('usuario')
  const rol = usuario?.rol

  function cerrarSesion() {
    removeLocalStorage('usuario')
    navigate('/')
  }

  const linkBase = 'text-white/80 hover:text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-white/10 transition'
  const linkActivo = 'text-white bg-white/20 text-sm font-medium px-3 py-1.5 rounded-lg'

  const linksEstudiante = [
    { to: '/dashboard/menu-estudiante', label: 'INICIO' },
    { to: '/dashboard/tutorias',        label: 'TUTORIAS' },
    { to: '/dashboard/mensajes',        label: 'MENSAJES' },
    { to: '/dashboard/perfil',          label: 'PERFIL' },
  ]

  const linksTutor = [
    { to: '/dashboard/menu-tutor',  label: 'INICIO' },
    { to: '/dashboard/tutorias',    label: 'TUTORIAS' },
    { to: '/dashboard/mensajes',    label: 'MENSAJES' },
    { to: '/dashboard/perfil',      label: 'PERFIL' },
  ]

  const links = rol === 'tutor' ? linksTutor : linksEstudiante

  return (
    <header className="bg-[#E8007D] px-6 py-3 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-6">
        <span className="text-white font-bold text-lg">CESDE</span>
        <nav className="flex gap-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => isActive ? linkActivo : linkBase}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <button
        onClick={cerrarSesion}
        className="text-white border border-white/40 hover:bg-white/10 text-sm px-4 py-1.5 rounded-lg transition"
      >
        Cerrar sesión
      </button>
    </header>
  )
}
