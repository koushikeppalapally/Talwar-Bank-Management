import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'
import API from '../../api'

export default function AdminProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const user = API.getCurrentUser()
    if (!user || user.role !== 'Admin') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    setLoading(false)
  }, [navigate])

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
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Admin Profile</h2>
            <p className="text-orange-200">Manage your profile and settings</p>
          </div>

          <div className="bg-white bg-opacity-95 rounded-lg p-8 shadow-lg">
            <div className="max-w-2xl">
              {/* Profile Header */}
              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-r from-orange-400 to-orange-300 rounded-full flex items-center justify-center text-4xl text-white font-bold">
                  {currentUser?.name?.split(' ').map(n => n[0]).join('') || 'A'}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{currentUser?.name}</h3>
                  <p className="text-orange-600 font-semibold">{currentUser?.role}</p>
                  <p className="text-gray-600 text-sm">{currentUser?.email}</p>
                </div>
              </div>

              {/* Profile Information */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={currentUser?.name}
                    disabled
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={currentUser?.email}
                    disabled
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                  <input
                    type="text"
                    value={currentUser?.role}
                    disabled
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  />
                </div>

                <div className="pt-6">
                  <button className="w-full bg-gradient-to-r from-orange-400 to-orange-300 hover:from-orange-500 hover:to-orange-400 text-white font-bold py-3 rounded-lg transition-all duration-200 cursor-pointer">
                    Change Password
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
