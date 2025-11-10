import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'
import API from '../../api'

export default function AdminManagers() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [managers, setManagers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedManager, setSelectedManager] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', branches: [] })
  const navigate = useNavigate()

  useEffect(() => {
    const user = API.getCurrentUser()
    if (!user || user.role !== 'Admin') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    loadManagers()
    setLoading(false)
  }, [navigate])

  const loadManagers = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const managersList = users.filter(u => u.role === 'Manager')
    setManagers(managersList)
  }

  const handleAddClick = () => {
    setFormData({ name: '', email: '', phone: '', password: '', branches: [] })
    setSelectedManager(null)
    setShowAddModal(true)
  }

  const handleEditClick = (manager) => {
    setFormData({
      name: manager.name,
      email: manager.email,
      phone: manager.phone || '',
      password: manager.password,
      branches: manager.branchIds || []
    })
    setSelectedManager(manager)
    setShowEditModal(true)
  }

  const handleSaveManager = () => {
    if (!formData.name || !formData.email || !formData.password) {
      alert('Please fill all required fields')
      return
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]')

    if (selectedManager) {
      const index = users.findIndex(u => u.id === selectedManager.id)
      if (index > -1) {
        users[index] = {
          ...users[index],
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          branchIds: formData.branches.length > 0 ? formData.branches : [1]
        }
      }
      setShowEditModal(false)
    } else {
      const newManager = {
        id: users.length + 1,
        email: formData.email,
        password: formData.password,
        name: formData.name,
        phone: formData.phone,
        role: 'Manager',
        branchIds: formData.branches.length > 0 ? formData.branches : [1],
        status: 'Approved'
      }
      users.push(newManager)
      setShowAddModal(false)
    }

    localStorage.setItem('users', JSON.stringify(users))
    loadManagers()
  }

  const handleDeleteManager = (managerId) => {
    if (window.confirm('Are you sure you want to remove this manager?')) {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const filtered = users.filter(u => u.id !== managerId)
      localStorage.setItem('users', JSON.stringify(filtered))
      loadManagers()
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-700 flex items-center justify-center">
        <p className="text-xl text-white">Loading Managers...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-700 flex flex-col md:flex-row">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <AdminHeader
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          currentUser={currentUser}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Managers Management</h2>
            <p className="text-orange-200">Manage all bank managers and their access levels</p>
          </div>

          <div className="bg-white bg-opacity-95 rounded-lg shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Active Managers ({managers.length})</h3>
              <button 
                onClick={handleAddClick}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 cursor-pointer">
                ➕ Add Manager
              </button>
            </div>

            {managers.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b-2 border-gray-300">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Branches</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {managers.map((manager) => (
                      <tr key={manager.id} className="hover:bg-gray-50 transition-all duration-200">
                        <td className="px-6 py-4 text-gray-900 font-medium">{manager.name}</td>
                        <td className="px-6 py-4 text-gray-600">{manager.email}</td>
                        <td className="px-6 py-4 text-gray-600">{manager.branchIds?.length || 0} branches</td>
                        <td className="px-6 py-4">
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                            Active
                          </span>
                        </td>
                        <td className="px-6 py-4 flex gap-2">
                          <button 
                            onClick={() => handleEditClick(manager)}
                            className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteManager(manager.id)}
                            className="text-red-600 hover:text-red-800 font-medium text-sm">
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 text-lg">No managers found</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg border-l-4 border-orange-400">
              <p className="text-gray-600 text-sm font-semibold mb-1">Total Managers</p>
              <p className="text-4xl font-bold text-gray-900">{managers.length}</p>
              <p className="text-xs text-green-600 mt-3 font-medium">All approved</p>
            </div>

            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg border-l-4 border-orange-400">
              <p className="text-gray-600 text-sm font-semibold mb-1">Average Branches</p>
              <p className="text-4xl font-bold text-gray-900">
                {managers.length > 0 ? (managers.reduce((sum, m) => sum + (m.branchIds?.length || 0), 0) / managers.length).toFixed(1) : 0}
              </p>
              <p className="text-xs text-blue-600 mt-3 font-medium">Per manager</p>
            </div>

            <div className="bg-white bg-opacity-95 rounded-lg p-6 shadow-lg border-l-4 border-orange-400">
              <p className="text-gray-600 text-sm font-semibold mb-1">Coverage</p>
              <p className="text-4xl font-bold text-gray-900">100%</p>
              <p className="text-xs text-green-600 mt-3 font-medium">All branches managed</p>
            </div>
          </div>
        </main>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Add New Manager</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter manager name"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Enter email"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="Enter phone number"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Enter password"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Assign Branches</label>
                <div className="space-y-2">
                  {[1, 2, 3, 4].map(branchId => (
                    <label key={branchId} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.branches.includes(branchId)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({...formData, branches: [...formData.branches, branchId]})
                          } else {
                            setFormData({...formData, branches: formData.branches.filter(b => b !== branchId)})
                          }
                        }}
                        className="w-4 h-4 accent-orange-500 cursor-pointer"
                      />
                      <span className="text-gray-700">Branch {branchId}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSaveManager}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition-all duration-300 cursor-pointer">
                ✓ Save
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-medium py-2 rounded-lg transition-all duration-300 cursor-pointer">
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Edit Manager</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Assign Branches</label>
                <div className="space-y-2">
                  {[1, 2, 3, 4].map(branchId => (
                    <label key={branchId} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.branches.includes(branchId)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({...formData, branches: [...formData.branches, branchId]})
                          } else {
                            setFormData({...formData, branches: formData.branches.filter(b => b !== branchId)})
                          }
                        }}
                        className="w-4 h-4 accent-orange-500 cursor-pointer"
                      />
                      <span className="text-gray-700">Branch {branchId}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSaveManager}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition-all duration-300 cursor-pointer">
                ✓ Save Changes
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-medium py-2 rounded-lg transition-all duration-300 cursor-pointer">
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
