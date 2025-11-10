import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminAccessRequests from './pages/admin/AdminAccessRequests'
import AdminProfile from './pages/admin/AdminProfile'
import AdminManagers from './pages/admin/AdminManagers'
import AdminBranches from './pages/admin/AdminBranches'
import AdminReports from './pages/admin/AdminReports'
import AdminSettings from './pages/admin/AdminSettings'
import ManagerDashboard from './pages/manager/ManagerDashboard'
import ManagerBranches from './pages/manager/ManagerBranches'
import ManagerServices from './pages/manager/ManagerServices'
import ManagerCustomers from './pages/manager/ManagerCustomers'
import ManagerTransactions from './pages/manager/ManagerTransactions'
import ManagerReports from './pages/manager/ManagerReports'
import ManagerProfile from './pages/manager/ManagerProfile'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/requests"
          element={
            <ProtectedRoute>
              <AdminAccessRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute>
              <AdminProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/managers"
          element={
            <ProtectedRoute>
              <AdminManagers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/branches"
          element={
            <ProtectedRoute>
              <AdminBranches />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute>
              <AdminReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <AdminSettings />
            </ProtectedRoute>
          }
        />

        {/* Manager Routes */}
        <Route
          path="/manager/dashboard"
          element={
            <ProtectedRoute>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/branches"
          element={
            <ProtectedRoute>
              <ManagerBranches />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/services"
          element={
            <ProtectedRoute>
              <ManagerServices />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/customers"
          element={
            <ProtectedRoute>
              <ManagerCustomers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/transactions"
          element={
            <ProtectedRoute>
              <ManagerTransactions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/reports"
          element={
            <ProtectedRoute>
              <ManagerReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/profile"
          element={
            <ProtectedRoute>
              <ManagerProfile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App

