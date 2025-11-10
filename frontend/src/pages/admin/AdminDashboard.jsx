import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [stats, setStats] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    if (!user.id || user.role !== 'Admin') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    
    // Get statistics from localStorage
    const managers = JSON.parse(localStorage.getItem('users') || '[]').filter(u => u.role === 'Manager')
    const branches = JSON.parse(localStorage.getItem('branches') || '[]')
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    
    setStats({
      totalManagers: managers.length,
      totalBranches: branches.length,
      activeUsers: managers.length + 1, // managers + admin
      pendingRequests: 0,
      totalTransactions: transactions.length,
      systemRevenue: '₹' + (transactions.reduce((sum, t) => sum + (t.amount || 0), 0) / 10000000).toFixed(1) + 'B',
    })
  }, [navigate])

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
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              Welcome, {currentUser?.name}
            </h2>
            <p className="text-orange-200">System Overview & Management</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Total Managers */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Total Managers</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.totalManagers}</p>
                </div>
                <div className="text-5xl opacity-20">👥</div>
              </div>
              <p className="text-xs text-green-600 mt-3 font-medium">↑ 2 new this month</p>
            </div>

            {/* Total Branches */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Total Branches</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.totalBranches}</p>
                </div>
                <div className="text-5xl opacity-20">🏢</div>
              </div>
              <p className="text-xs text-blue-600 mt-3 font-medium">All operational</p>
            </div>

            {/* Active Users */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Active Users</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.activeUsers}</p>
                </div>
                <div className="text-5xl opacity-20">👤</div>
              </div>
              <p className="text-xs text-green-600 mt-3 font-medium">Online now</p>
            </div>

            {/* Pending Requests */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-red-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Pending Requests</p>
                  <p className="text-4xl font-bold text-red-600">{stats?.pendingRequests}</p>
                </div>
                <div className="text-5xl opacity-20">⏳</div>
              </div>
              <button className="text-xs text-orange-600 font-bold mt-3 hover:underline cursor-pointer">
                Review Now →
              </button>
            </div>

            {/* Total Transactions */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Transactions</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.totalTransactions}</p>
                </div>
                <div className="text-5xl opacity-20">💱</div>
              </div>
              <p className="text-xs text-green-600 mt-3 font-medium">This month</p>
            </div>

            {/* System Revenue */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">System Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.systemRevenue}</p>
                </div>
                <div className="text-5xl opacity-20">💰</div>
              </div>
              <p className="text-xs text-green-600 mt-3 font-medium">↑ 12% growth</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button 
                onClick={() => navigate('/admin/requests')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                📋 View Requests
              </button>
              <button 
                onClick={() => navigate('/admin/managers')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                👥 Manage Managers
              </button>
              <button 
                onClick={() => navigate('/admin/reports')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                📊 View Reports
              </button>
              <button 
                onClick={() => navigate('/admin/settings')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                ⚙️ Settings
              </button>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">System Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Database Server</span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="text-green-600 font-semibold">Operational</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">API Services</span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="text-green-600 font-semibold">Operational</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Security Layer</span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="text-green-600 font-semibold">Operational</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Backup System</span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  <span className="text-yellow-600 font-semibold">In Progress</span>
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
