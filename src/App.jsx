import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routerApp } from './routes/routerApp'

const router = createBrowserRouter(routerApp)

export default function App() {
  return <RouterProvider router={router} />
}