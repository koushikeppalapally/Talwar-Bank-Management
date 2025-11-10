import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'
import API from '../../api'

export default function AdminAccessRequests() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const user = API.getCurrentUser()
    if (!user || user.role !== 'Admin') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    
    // Fetch pending requests
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const pendingRequests = users.filter((u) => u.status === 'Pending')
    setRequests(pendingRequests)
    setLoading(false)
  }, [navigate])

  const handleApprove = (userId) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex((u) => u.id === userId)
    if (userIndex !== -1) {
      users[userIndex].status = 'Approved'
      users[userIndex].role = 'Manager'
      localStorage.setItem('users', JSON.stringify(users))
      setRequests(requests.filter((r) => r.id !== userId))
      alert('User approved as Manager!')
    }
  }

  const handleReject = (userId) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex((u) => u.id === userId)
    if (userIndex !== -1) {
      users[userIndex].status = 'Rejected'
      localStorage.setItem('users', JSON.stringify(users))
      setRequests(requests.filter((r) => r.id !== userId))
      alert('User request rejected!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-700 flex items-center justify-center">
        <p className="text-xl text-white">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-700 flex flex-col md:flex-row">
      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <AdminHeader
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          currentUser={currentUser}
        />

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              Access Requests
            </h2>
            <p className="text-orange-200">Manage pending manager registration requests</p>
          </div>

          {requests.length === 0 ? (
            <div className="bg-white bg-opacity-95 rounded-lg p-8 text-center shadow-lg">
              <p className="text-2xl text-gray-900 font-bold mb-2">✅ All Caught Up!</p>
              <p className="text-gray-600">No pending requests at this time.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <div
                  key={request.id}
                  className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Request Info */}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {request.name}
                      </h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p>
                          <span className="font-semibold">Email:</span> {request.email}
                        </p>
                        <p>
                          <span className="font-semibold">Phone:</span> {request.phone}
                        </p>
                        <p>
                          <span className="font-semibold">Requested Role:</span>{' '}
                          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">
                            Manager
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleApprove(request.id)}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
                      >
                        ✓ Approve
                      </button>
                      <button
                        onClick={() => handleReject(request.id)}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
                      >
                        ✕ Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
