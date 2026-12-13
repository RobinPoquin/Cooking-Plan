import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../lib/useAuth'

// Protège les pages privées : laisse passer si connecté, sinon renvoie vers la connexion.
export default function ProtectedRoute() {
  const { session, loading } = useAuth()

  if (loading) return <p>Chargement…</p>
  if (!session) return <Navigate to="/login" replace />

  return <Outlet />
}