
import { createBrowserRouter, RouterProvider, redirect } from 'react-router-dom';
import Shell from './Shell';
import Login from './pages/Login';
import Register from './pages/Register';
import Terms from './pages/Terms';
import Dashboard from './pages/Dashboard';
import Picks from './pages/Picks';
import Results from './pages/Results';
import Ranking from './pages/Ranking';
import Help from './pages/Help';
import AdminDashboard from './pages/AdminDashboard';
import AdminConfig from './pages/AdminConfig';
import AdminUsers from './pages/AdminUsers';
import AdminDraws from './pages/AdminDraws';
import NotFound from './pages/NotFound';
import { currentUser } from './utils/auth';

const requireAuth = (role?: 'admin' | 'user') => () => {
  const user = currentUser();
  if (!user) throw redirect('/login');
  if (role && user.role !== role) throw redirect('/');
  return null;
};

const router = createBrowserRouter([
  { path: '/', element: <Shell />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'picks', element: <Picks />, loader: requireAuth('user') },
      { path: 'results', element: <Results />, loader: requireAuth('user') },
      { path: 'ranking', element: <Ranking /> },
      { path: 'terms', element: <Terms /> },
      { path: 'help', element: <Help /> },

      { path: 'admin', element: <AdminDashboard />, loader: requireAuth('admin') },
      { path: 'admin/config', element: <AdminConfig />, loader: requireAuth('admin') },
      { path: 'admin/users', element: <AdminUsers />, loader: requireAuth('admin') },
      { path: 'admin/draws', element: <AdminDraws />, loader: requireAuth('admin') },
    ]
  },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '*', element: <NotFound /> }
]);

export default function AppRouter() { return <RouterProvider router={router} />; }
