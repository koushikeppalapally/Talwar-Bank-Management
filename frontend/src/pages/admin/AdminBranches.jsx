import React, { useState, useEffect } from 'react'
import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'

export default function AdminBranches() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [branches, setBranches] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedBranch, setSelectedBranch] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    code: '',
    employees: 0,
    phone: '',
    ifscCode: ''
  })

  useEffect(() => {
    loadBranches()
  }, [])

  const loadBranches = () => {
    const data = JSON.parse(localStorage.getItem('branches') || '[]')
    setBranches(data)
  }

  const handleAddClick = () => {
    setSelectedBranch(null)
    setFormData({
      name: '',
      city: '',
      code: '',
      employees: 0,
      phone: '',
      ifscCode: ''
    })
    setShowAddModal(true)
  }

  const handleEditClick = (branch) => {
    setSelectedBranch(branch)
    setFormData(branch)
    setShowEditModal(true)
  }

  const handleSaveBranch = () => {
    if (!formData.name || !formData.city || !formData.code) {
      alert('Please fill in all required fields (Name, City, Code)')
      return
    }

    const allBranches = JSON.parse(localStorage.getItem('branches') || '[]')

    if (selectedBranch) {
      // Edit mode
      const index = allBranches.findIndex(b => b.id === selectedBranch.id)
      if (index !== -1) {
        allBranches[index] = { ...allBranches[index], ...formData }
      }
      setShowEditModal(false)
    } else {
      // Add mode
      const newBranch = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toLocaleDateString()
      }
      allBranches.push(newBranch)
      setShowAddModal(false)
    }

    localStorage.setItem('branches', JSON.stringify(allBranches))
    loadBranches()
  }

  const handleDeleteBranch = (branchId) => {
    if (window.confirm('Are you sure you want to delete this branch?')) {
      const allBranches = JSON.parse(localStorage.getItem('branches') || '[]')
      const filtered = allBranches.filter(b => b.id !== branchId)
      localStorage.setItem('branches', JSON.stringify(filtered))
      loadBranches()
    }
  }

  return (
    <div className="min-h-screen bg-gray-700 flex flex-col md:flex-row">
      <AdminSidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col">
        <AdminHeader 
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="p-4 sm:p-6 lg:p-8 bg-gray-700 flex-1 overflow-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Branches Management</h1>
              <p className="text-gray-600 mt-1">Manage all bank branches</p>
            </div>
            <button
              onClick={handleAddClick}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              ➕ Add Branch
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Total Branches</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">{branches.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Total Employees</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">
                {branches.reduce((sum, b) => sum + (parseInt(b.employees) || 0), 0)}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Cities Covered</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">
                {new Set(branches.map(b => b.city)).size}
              </p>
            </div>
          </div>

          {/* Branches Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Branch Name</th>
                  <th className="px-6 py-4 text-left">City</th>
                  <th className="px-6 py-4 text-left">Code</th>
                  <th className="px-6 py-4 text-left">IFSC</th>
                  <th className="px-6 py-4 text-left">Employees</th>
                  <th className="px-6 py-4 text-left">Phone</th>
                  <th className="px-6 py-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {branches.map((branch) => (
                  <tr key={branch.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-800">{branch.name}</td>
                    <td className="px-6 py-4 text-gray-600">{branch.city}</td>
                    <td className="px-6 py-4 text-gray-600">{branch.code}</td>
                    <td className="px-6 py-4 text-gray-600">{branch.ifscCode || '-'}</td>
                    <td className="px-6 py-4 text-gray-600">{branch.employees}</td>
                    <td className="px-6 py-4 text-gray-600">{branch.phone || '-'}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleEditClick(branch)}
                        className="text-blue-500 hover:text-blue-700 mr-4 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBranch(branch.id)}
                        className="text-red-500 hover:text-red-700 font-medium"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {branches.length === 0 && (
              <div className="p-8 text-center text-gray-600">
                <p>No branches found. Click "➕ Add Branch" to create one.</p>
              </div>
            )}
          </div>

          {/* Add Branch Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Branch</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Branch Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Downtown Branch"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Mumbai"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Branch Code *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., TB001"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      IFSC Code
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., TALB0001"
                      value={formData.ifscCode}
                      onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Employees
                    </label>
                    <input
                      type="number"
                      placeholder="e.g., 15"
                      value={formData.employees}
                      onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g., +91-22-1234567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={handleSaveBranch}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-medium transition"
                  >
                    ✓ Save
                  </button>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg font-medium transition"
                  >
                    ✕ Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Edit Branch Modal */}
          {showEditModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Branch</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Branch Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Branch Code *
                    </label>
                    <input
                      type="text"
                      disabled
                      value={formData.code}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      IFSC Code
                    </label>
                    <input
                      type="text"
                      value={formData.ifscCode}
                      onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Employees
                    </label>
                    <input
                      type="number"
                      value={formData.employees}
                      onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={handleSaveBranch}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-medium transition"
                  >
                    ✓ Save
                  </button>
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg font-medium transition"
                  >
                    ✕ Cancel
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
