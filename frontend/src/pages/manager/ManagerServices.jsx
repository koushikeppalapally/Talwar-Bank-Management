import React, { useState, useEffect } from 'react'
import ManagerHeader from '../../components/ManagerHeader'
import ManagerSidebar from '../../components/ManagerSidebar'

export default function ManagerServices() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [services, setServices] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    type: 'Account',
    description: '',
    status: 'Active'
  })

  useEffect(() => {
    loadServices()
  }, [])

  const loadServices = () => {
    const data = JSON.parse(localStorage.getItem('services') || '[]')
    setServices(data)
  }

  const handleAddClick = () => {
    setSelectedService(null)
    setFormData({
      name: '',
      type: 'Account',
      description: '',
      status: 'Active'
    })
    setShowAddModal(true)
  }

  const handleSaveService = () => {
    if (!formData.name || !formData.type) {
      alert('Please fill in required fields (Name, Type)')
      return
    }

    const allServices = JSON.parse(localStorage.getItem('services') || '[]')

    if (selectedService) {
      // Edit mode
      const index = allServices.findIndex(s => s.id === selectedService.id)
      if (index !== -1) {
        allServices[index] = { ...allServices[index], ...formData }
      }
    } else {
      // Add mode
      const newService = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toLocaleDateString(),
        taskCount: 0
      }
      allServices.push(newService)
    }

    localStorage.setItem('services', JSON.stringify(allServices))
    loadServices()
    setShowAddModal(false)
  }

  const handleDeleteService = (serviceId) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      const allServices = JSON.parse(localStorage.getItem('services') || '[]')
      const filtered = allServices.filter(s => s.id !== serviceId)
      localStorage.setItem('services', JSON.stringify(filtered))
      loadServices()
    }
  }

  const getServiceStats = () => {
    const total = services.length
    const active = services.filter(s => s.status === 'Active').length
    const totalTasks = services.reduce((sum, s) => sum + (s.taskCount || 0), 0)
    return { total, active, totalTasks }
  }

  const stats = getServiceStats()

  return (
    <div className="min-h-screen bg-gray-700 flex flex-col md:flex-row">
      <ManagerSidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col">
        <ManagerHeader 
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 p-8 bg-gray-700 overflow-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Services</h1>
              <p className="text-gray-600 mt-1">Manage banking services</p>
            </div>
            <button
              onClick={handleAddClick}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              ➕ Add Service
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Total Services</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">{stats.total}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Active Services</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">{stats.active}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Total Tasks</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">{stats.totalTasks}</p>
            </div>
          </div>

          {/* Services Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Service Name</th>
                  <th className="px-6 py-4 text-left">Type</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Tasks</th>
                  <th className="px-6 py-4 text-left">Description</th>
                  <th className="px-6 py-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-800">{service.name}</td>
                    <td className="px-6 py-4 text-gray-600">{service.type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        service.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {service.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{service.taskCount || 0}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm truncate max-w-xs">{service.description}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedService(service)
                          setFormData(service)
                          setShowAddModal(true)
                        }}
                        className="text-blue-500 hover:text-blue-700 mr-4 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteService(service.id)}
                        className="text-red-500 hover:text-red-700 font-medium"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {services.length === 0 && (
              <div className="p-8 text-center text-gray-600">
                <p>No services found. Click "➕ Add Service" to create one.</p>
              </div>
            )}
          </div>

          {/* Add/Edit Service Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {selectedService ? 'Edit Service' : 'Add New Service'}
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Service Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Savings Account"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Service Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    >
                      <option value="Account">Account</option>
                      <option value="Loan">Loan</option>
                      <option value="Card">Card</option>
                      <option value="Investment">Investment</option>
                      <option value="Insurance">Insurance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      placeholder="Service description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                      rows="3"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={handleSaveService}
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
        </main>
      </div>
    </div>
  )
}
