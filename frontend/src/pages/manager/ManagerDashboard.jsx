import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ManagerHeader from '../../components/ManagerHeader'
import ManagerSidebar from '../../components/ManagerSidebar'

export default function ManagerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [stats, setStats] = useState(null)
  const [branches, setBranches] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    if (!user.id || user.role !== 'Manager') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    
    // Get branches from localStorage
    const allBranches = JSON.parse(localStorage.getItem('branches') || '[]')
    setBranches(allBranches)
    
    // Get statistics from localStorage
    const customers = JSON.parse(localStorage.getItem('customers') || '[]')
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    
    setStats({
      totalCustomers: customers.length,
      activeAccounts: customers.filter(c => c.status === 'Active').length,
      dailyTransactions: transactions.length,
      branchRevenue: '₹' + (transactions.reduce((sum, t) => sum + (t.amount || 0), 0) / 1000000).toFixed(1) + 'M',
      pendingLoans: 0,
      totalEmployees: allBranches.reduce((sum, b) => sum + (b.employees || 0), 0),
    })
  }, [navigate])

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
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              Welcome, {currentUser?.name}
            </h2>
            <p className="text-orange-200">
              {branches.length > 0
                ? `Managing ${branches.map((b) => b.name).join(', ')}`
                : 'Branch Management Dashboard'}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Total Customers */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Total Customers</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.totalCustomers}</p>
                </div>
                <div className="text-5xl opacity-20">👥</div>
              </div>
              <p className="text-xs text-green-600 mt-3 font-medium">↑ 45 new this month</p>
            </div>

            {/* Active Accounts */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Active Accounts</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.activeAccounts}</p>
                </div>
                <div className="text-5xl opacity-20">💳</div>
              </div>
              <p className="text-xs text-blue-600 mt-3 font-medium">98% account health</p>
            </div>

            {/* Daily Transactions */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Daily Transactions</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.dailyTransactions}</p>
                </div>
                <div className="text-5xl opacity-20">💱</div>
              </div>
              <p className="text-xs text-green-600 mt-3 font-medium">Today</p>
            </div>

            {/* Branch Revenue */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Branch Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">{stats?.branchRevenue}</p>
                </div>
                <div className="text-5xl opacity-20">💰</div>
              </div>
              <p className="text-xs text-green-600 mt-3 font-medium">This quarter</p>
            </div>

            {/* Pending Loans */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Pending Loans</p>
                  <p className="text-4xl font-bold text-orange-600">{stats?.pendingLoans}</p>
                </div>
                <div className="text-5xl opacity-20">📋</div>
              </div>
              <button className="text-xs text-orange-600 font-bold mt-3 hover:underline cursor-pointer">
                Review Now →
              </button>
            </div>

            {/* Total Employees */}
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold mb-1">Total Employees</p>
                  <p className="text-4xl font-bold text-gray-900">{stats?.totalEmployees}</p>
                </div>
                <div className="text-5xl opacity-20">👤</div>
              </div>
              <p className="text-xs text-blue-600 mt-3 font-medium">Branch staff</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button 
                onClick={() => navigate('/manager/customers')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                ➕ New Customer
              </button>
              <button 
                onClick={() => navigate('/manager/transactions')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                💱 New Transaction
              </button>
              <button 
                onClick={() => navigate('/manager/reports')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                📊 Generate Report
              </button>
              <button 
                onClick={() => navigate('/manager/services')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:shadow-lg shadow-md"
              >
                📈 View Services
              </button>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4 pb-3 border-b border-gray-200">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  ✓
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">Loan Application Approved</p>
                  <p className="text-xs text-gray-500">Today at 2:30 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 pb-3 border-b border-gray-200">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  💱
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">Transfer Completed: ₹50,000</p>
                  <p className="text-xs text-gray-500">Today at 1:15 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  👤
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">New Customer Registration</p>
                  <p className="text-xs text-gray-500">Today at 11:45 AM</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
