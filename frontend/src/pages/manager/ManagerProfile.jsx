import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ManagerHeader from '../../components/ManagerHeader'
import ManagerSidebar from '../../components/ManagerSidebar'

export default function ManagerProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    if (!user.id || user.role !== 'Manager') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
    })
  }, [navigate])

  const handleSaveProfile = () => {
    if (!formData.name || !formData.email) {
      alert('Please fill required fields')
      return
    }

    const allUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = allUsers.findIndex(u => u.id === currentUser.id)
    
    if (userIndex !== -1) {
      allUsers[userIndex] = {
        ...allUsers[userIndex],
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      }
      localStorage.setItem('users', JSON.stringify(allUsers))
      
      const updatedUser = {...currentUser, ...formData}
      localStorage.setItem('currentUser', JSON.stringify(updatedUser))
      setCurrentUser(updatedUser)
      setIsEditing(false)
      alert('Profile updated successfully!')
    }
  }

  const handleChangePassword = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      alert('Please fill all password fields')
      return
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match')
      return
    }

    if (passwordData.currentPassword !== currentUser.password) {
      alert('Current password is incorrect')
      return
    }

    const allUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = allUsers.findIndex(u => u.id === currentUser.id)
    
    if (userIndex !== -1) {
      allUsers[userIndex].password = passwordData.newPassword
      localStorage.setItem('users', JSON.stringify(allUsers))
      
      const updatedUser = {...currentUser, password: passwordData.newPassword}
      localStorage.setItem('currentUser', JSON.stringify(updatedUser))
      setCurrentUser(updatedUser)
      setShowPasswordModal(false)
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      alert('Password changed successfully!')
    }
  }

  const getUserStats = () => {
    const customers = JSON.parse(localStorage.getItem('customers') || '[]')
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    
    return {
      totalCustomers: customers.length,
      activeCustomers: customers.filter(c => c.status === 'Active').length,
      totalTransactions: transactions.length,
    }
  }

  const stats = getUserStats()


  return (
    <div className="min-h-screen bg-gray-700 flex flex-col md:flex-row">
      {/* Sidebar */}
      <ManagerSidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <ManagerHeader 
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          currentUser={currentUser}
        />

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {/* Title Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">My Profile</h2>
            <p className="text-orange-200">Manage your account information</p>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar & Basic Info */}
              <div className="flex flex-col items-center md:items-start">
                <div className="w-32 h-32 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center text-white text-5xl font-bold mb-4 shadow-lg">
                  {currentUser?.name?.split(' ').map(n => n[0]).join('') || 'M'}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{currentUser?.name}</h3>
                <p className="text-gray-600 font-medium">{currentUser?.role}</p>
                <p className="text-green-600 font-semibold mt-2">● Active</p>
              </div>

              {/* Profile Details */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      disabled={!isEditing}
                      className={`w-full px-4 py-2 border-2 rounded-lg font-medium transition-all duration-200 ${
                        isEditing 
                          ? 'border-orange-500 bg-white text-gray-900' 
                          : 'border-gray-300 bg-gray-50 text-gray-900 cursor-not-allowed'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      disabled={!isEditing}
                      className={`w-full px-4 py-2 border-2 rounded-lg font-medium transition-all duration-200 ${
                        isEditing 
                          ? 'border-orange-500 bg-white text-gray-900' 
                          : 'border-gray-300 bg-gray-50 text-gray-900 cursor-not-allowed'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      disabled={!isEditing}
                      className={`w-full px-4 py-2 border-2 rounded-lg font-medium transition-all duration-200 ${
                        isEditing 
                          ? 'border-orange-500 bg-white text-gray-900' 
                          : 'border-gray-300 bg-gray-50 text-gray-900 cursor-not-allowed'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                    <input 
                      type="text" 
                      value={currentUser?.role} 
                      disabled
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-50 text-gray-900 font-medium cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4">
              {!isEditing ? (
                <>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded-lg transition-all duration-200"
                  >
                    ✏️ Edit Profile
                  </button>
                  <button 
                    onClick={() => setShowPasswordModal(true)}
                    className="border-2 border-orange-500 text-orange-600 hover:text-orange-800 font-medium py-2 px-6 rounded-lg hover:bg-orange-50 transition-all duration-200"
                  >
                    🔑 Change Password
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={handleSaveProfile}
                    className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-6 rounded-lg transition-all duration-200"
                  >
                    ✓ Save Changes
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-lg transition-all duration-200"
                  >
                    ✕ Cancel
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-400">
              <p className="text-gray-600 text-sm font-medium">Total Customers</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{stats.totalCustomers}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-400">
              <p className="text-gray-600 text-sm font-medium">Active Customers</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{stats.activeCustomers}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-400">
              <p className="text-gray-600 text-sm font-medium">Total Transactions</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{stats.totalTransactions}</p>
            </div>
          </div>

          {/* Password Change Modal */}
          {showPasswordModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">Change Password</h3>
                    <button
                      onClick={() => setShowPasswordModal(false)}
                      className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
                      <input 
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                      <input 
                        type="password"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                      <input 
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => setShowPasswordModal(false)}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleChangePassword}
                      className="flex-1 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-all duration-200 font-medium"
                    >
                      Update
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
