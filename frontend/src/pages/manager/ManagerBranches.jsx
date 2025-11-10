import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ManagerHeader from '../../components/ManagerHeader'
import ManagerSidebar from '../../components/ManagerSidebar'

export default function ManagerBranches() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [branches, setBranches] = useState([])
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedBranch, setSelectedBranch] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    if (!user.id || user.role !== 'Manager') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    loadBranches()
  }, [navigate])

  const loadBranches = () => {
    const allBranches = JSON.parse(localStorage.getItem('branches') || '[]')
    setBranches(allBranches)
  }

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
            <h2 className="text-3xl font-bold text-white mb-2">Branch Management</h2>
            <p className="text-orange-200">View and manage branch information</p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Total Branches</p>
              <p className="text-3xl font-bold text-orange-600">{branches.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Total Staff</p>
              <p className="text-3xl font-bold text-orange-600">{branches.reduce((sum, b) => sum + (b.employees || 0), 0)}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Cities Covered</p>
              <p className="text-3xl font-bold text-orange-600">{new Set(branches.map(b => b.city)).size}</p>
            </div>
          </div>

          {/* Branches Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Branch Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">City</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Code</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Staff</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {branches.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-600">
                      No branches available
                    </td>
                  </tr>
                ) : (
                  branches.map((branch) => (
                    <tr key={branch.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{branch.name}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{branch.city}</td>
                      <td className="px-6 py-4 text-gray-600">{branch.code}</td>
                      <td className="px-6 py-4 text-gray-600">{branch.employees} employees</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            setSelectedBranch(branch)
                            setShowDetailsModal(true)
                          }}
                          className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all duration-200 text-sm font-medium"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Details Modal */}
          {showDetailsModal && selectedBranch && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-96 overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">Branch Details</h3>
                    <button
                      onClick={() => setShowDetailsModal(false)}
                      className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-semibold text-gray-600">Name</label>
                      <p className="text-gray-900">{selectedBranch.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600">City</label>
                      <p className="text-gray-900">{selectedBranch.city}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600">Branch Code</label>
                      <p className="text-gray-900">{selectedBranch.code}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600">IFSC Code</label>
                      <p className="text-gray-900">{selectedBranch.ifscCode}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600">Employees</label>
                      <p className="text-gray-900">{selectedBranch.employees}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600">Phone</label>
                      <p className="text-gray-900">{selectedBranch.phone}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowDetailsModal(false)}
                    className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition-all duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
