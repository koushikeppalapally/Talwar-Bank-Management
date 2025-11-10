import { Navigate } from 'react-router-dom'
import API from '../api'

export default function ProtectedRoute({ children }) {
  const isAuthenticated = API.isAuthenticated()
  const currentUser = API.getCurrentUser()

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />
  }

  return children
}
