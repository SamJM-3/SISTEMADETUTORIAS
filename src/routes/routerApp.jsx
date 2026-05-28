import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import MenuTutor from '../pages/MenuTutor'
import MenuEstudiante from '../pages/MenuEstudiante'
import Tutorias from '../pages/Tutorias'
import Mensajes from '../pages/Mensajes'
import Perfil from '../pages/Perfil'

export const routerApp = [
  { path: '/',         element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    path: '/dashboard',
    element: <Dashboard />,
    children: [
      { path: 'menu-tutor',       element: <MenuTutor /> },
      { path: 'menu-estudiante',  element: <MenuEstudiante /> },
      { path: 'tutorias',         element: <Tutorias /> },
      { path: 'mensajes',         element: <Mensajes /> },
      { path: 'perfil',           element: <Perfil /> },
    ],
  },
]
