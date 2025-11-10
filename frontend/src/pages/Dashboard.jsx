import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'

const IconRenderer = ({ iconName, className = 'w-6 h-6' }) => {
  const icons = {
    wallet: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h10m4 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>,
    briefcase: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m0 10v10l8 4" /></svg>,
    'arrow-down-up': <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>,
    send: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>,
    users: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 8.048M7.582 9.115a4 4 0 110 8.048M6 12a6 6 0 1112 0 6 6 0 01-12 0z" /></svg>,
    'bar-chart': <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    'check-circle': <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    shield: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  }
  return icons[iconName] || null
}

export default function Dashboard() {
  const [selectedBranch, setSelectedBranch] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)
  const [branches, setBranches] = useState([])
  const [services, setServices] = useState([])
  const [utilities, setUtilities] = useState([])
  const [statistics, setStatistics] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    // Fetch user and their data on component mount
    const user = API.getCurrentUser()
    if (user) {
      setCurrentUser(user)
      // Get user's accessible branches
      const userBranches = API.getUserBranches(user.id)
      setBranches(userBranches)
      // Get available services and utilities
      setServices(API.getServices())
      setUtilities(API.getUtilities())
      // Auto-select first branch
      if (userBranches.length > 0) {
        setSelectedBranch(userBranches[0].id)
        const stats = API.getBranchStatistics(userBranches[0].id)
        setStatistics(stats)
      }
    }
    setLoading(false)
  }, [])

  const handleBranchSelect = (branchId) => {
    setSelectedBranch(branchId)
    // Fetch statistics for the selected branch
    const stats = API.getBranchStatistics(branchId)
    setStatistics(stats)
  }

  const handleLogout = () => {
    API.logout()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-gradient-to-r from-orange-600 to-orange-500 shadow-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <span className="text-4xl">⚔️</span>
              <h1 className="text-2xl font-bold text-white">Talwar Bank Management</h1>
            </div>
            <div className="flex items-center space-x-4">
              {/* Branch Dropdown - Styled */}
              <div className="relative flex items-center">
                <label className="text-orange-100 text-xs font-semibold uppercase mr-2">Branch:</label>
                <select
                  value={selectedBranch || ''}
                  onChange={(e) => handleBranchSelect(parseInt(e.target.value))}
                  className="px-4 py-2 bg-white text-orange-900 border-2 border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer hover:border-white hover:bg-orange-50 transition-all duration-200 font-medium text-sm"
                >
                  <option value="">Select Branch...</option>
                  {branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name} ({branch.city})
                    </option>
                  ))}
                </select>
              </div>

              {/* Divider */}
              <div className="w-px h-6 bg-orange-400"></div>

              {/* User Avatar */}
              <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center text-orange-700 font-bold cursor-pointer hover:bg-orange-100 transition-all duration-200 shadow-md">
                {currentUser?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-all duration-200 shadow-md cursor-pointer transform hover:scale-105"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome, {currentUser?.fullName}
          </h2>
          <p className="text-gray-600 mt-2">
            Role: <span className="font-semibold text-orange-600">{currentUser?.role}</span>
          </p>
        </div>

        {selectedBranch && (
          <>
            {/* Services Section */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Branch Services</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white rounded-lg p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 cursor-pointer transform hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                      <IconRenderer iconName={service.icon} className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h4>
                    <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                    <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                      <span className="text-xs font-semibold text-orange-700">
                        Active Cases: {service.activeCount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Utilities Section */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Service Utilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {utilities.map((utility) => (
                  <div
                    key={utility.id}
                    className="bg-white rounded-lg p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 flex items-start gap-6 cursor-pointer transform hover:-translate-y-1"
                  >
                    <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 text-orange-600 hover:bg-orange-100 transition-all duration-200">
                      <IconRenderer iconName={utility.icon} className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{utility.name}</h4>
                      <p className="text-sm text-gray-600 mb-3">{utility.description}</p>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            utility.status === 'Active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {utility.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Branch Statistics */}
            <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg shadow-xl p-8 text-white mb-8 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6">📊 Branch Statistics</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-orange-500 bg-opacity-50 rounded-lg p-6 border border-orange-400 hover:bg-opacity-70 transition-all duration-200 cursor-pointer">
                  <p className="text-orange-100 text-sm mb-2">Total Customers</p>
                  <p className="text-4xl font-bold">{statistics?.totalCustomers || 0}</p>
                </div>
                <div className="bg-orange-500 bg-opacity-50 rounded-lg p-6 border border-orange-400 hover:bg-opacity-70 transition-all duration-200 cursor-pointer">
                  <p className="text-orange-100 text-sm mb-2">Active Accounts</p>
                  <p className="text-4xl font-bold">{statistics?.activeAccounts || 0}</p>
                </div>
                <div className="bg-orange-500 bg-opacity-50 rounded-lg p-6 border border-orange-400 hover:bg-opacity-70 transition-all duration-200 cursor-pointer">
                  <p className="text-orange-100 text-sm mb-2">Daily Transactions</p>
                  <p className="text-4xl font-bold">{statistics?.dailyTransactions || 0}</p>
                </div>
                <div className="bg-orange-500 bg-opacity-50 rounded-lg p-6 border border-orange-400 hover:bg-opacity-70 transition-all duration-200 cursor-pointer">
                  <p className="text-orange-100 text-sm mb-2">Branch Revenue</p>
                  <p className="text-4xl font-bold">{statistics?.branchRevenue || '₹0'}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-center py-8 text-gray-400 mt-12">
        <p>&copy; 2024 Talwar Bank Management System. All rights reserved.</p>
      </footer>
    </div>
  )
}
