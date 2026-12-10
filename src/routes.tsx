import type { RouteRecord } from 'vite-react-ssg'
import Home from './pages/Home'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

export const routes: RouteRecord[] = [
  { path: '/', element: <Home />, entry: 'src/pages/Home.tsx' },
  { path: '/privacy', element: <Privacy />, entry: 'src/pages/Privacy.tsx' },
  { path: '/404', element: <NotFound />, entry: 'src/pages/NotFound.tsx' },
  { path: '*', element: <NotFound /> },
]
