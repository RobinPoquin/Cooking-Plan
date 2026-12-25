import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/auth/ProtectedRoute'
import LoginPage from './pages/auth/LoginPage'
import HomePage from './pages/home/HomePage'
import CreateRecipePage from './pages/recipes/CreateRecipePage'
import AppLayout from './components/layout/AppLayout'

// Déclare les pages de l'appli, les pages privées étant placées derrière ProtectedRoute.
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipes/new" element={<CreateRecipePage />} />
        </Route>
      </Route>
    </Routes>
  )
}