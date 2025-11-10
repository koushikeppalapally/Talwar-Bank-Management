import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ManagerHeader from '../../components/ManagerHeader'
import ManagerSidebar from '../../components/ManagerSidebar'

export default function ManagerReports() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [reports, setReports] = useState([])
  const [showGenerateModal, setShowGenerateModal] = useState(false)
  const [formData, setFormData] = useState({
    type: 'Daily Activity',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  })
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}')
    if (!user.id || user.role !== 'Manager') {
      navigate('/')
      return
    }
    setCurrentUser(user)
    loadReports()
  }, [navigate])

  const loadReports = () => {
    const allReports = JSON.parse(localStorage.getItem('reports') || '[]')
    setReports(allReports)
  }

  const handleGenerateReport = () => {
    if (!formData.type || !formData.startDate || !formData.endDate) {
      alert('Please fill all fields')
      return
    }

    const allReports = JSON.parse(localStorage.getItem('reports') || '[]')
    const newReport = {
      id: Date.now(),
      type: formData.type,
      startDate: formData.startDate,
      endDate: formData.endDate,
      generatedOn: new Date().toLocaleDateString(),
      summary: `${formData.type} from ${formData.startDate} to ${formData.endDate}`,
      managerId: currentUser?.id,
    }

    allReports.push(newReport)
    localStorage.setItem('reports', JSON.stringify(allReports))
    loadReports()
    setShowGenerateModal(false)
    setFormData({
      type: 'Daily Activity',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
    })
  }

  const handleDeleteReport = (id) => {
    if (confirm('Delete this report?')) {
      const allReports = JSON.parse(localStorage.getItem('reports') || '[]')
      const filtered = allReports.filter(r => r.id !== id)
      localStorage.setItem('reports', JSON.stringify(filtered))
      loadReports()
    }
  }

  const handleDownloadReport = (report) => {
    const content = `TALWAR BANK - MANAGER REPORT\n\n` +
      `Type: ${report.type}\n` +
      `Period: ${report.startDate} to ${report.endDate}\n` +
      `Generated: ${report.generatedOn}\n` +
      `Summary: ${report.summary}\n`
    
    const element = document.createElement('a')
    element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(content)}`)
    element.setAttribute('download', `report_${report.id}.txt`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const getReportStats = () => {
    return {
      total: reports.length,
      thisMonth: reports.filter(r => new Date(r.generatedOn).getMonth() === new Date().getMonth()).length,
    }
  }

  const stats = getReportStats()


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
            <h2 className="text-3xl font-bold text-white mb-2">Reports</h2>
            <p className="text-orange-200">Generate and manage branch reports</p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Total Reports</p>
              <p className="text-3xl font-bold text-orange-600">{stats.total}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">This Month</p>
              <p className="text-3xl font-bold text-orange-600">{stats.thisMonth}</p>
            </div>
          </div>

          {/* Generate Button */}
          <div className="mb-8">
            <button
              onClick={() => setShowGenerateModal(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200"
            >
              + Generate New Report
            </button>
          </div>

          {/* Reports Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Period</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Generated</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-gray-600">
                      No reports generated yet
                    </td>
                  </tr>
                ) : (
                  reports.map((report) => (
                    <tr key={report.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{report.type}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{report.startDate} to {report.endDate}</td>
                      <td className="px-6 py-4 text-gray-600">{report.generatedOn}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDownloadReport(report)}
                            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-all duration-200 text-sm"
                          >
                            Download
                          </button>
                          <button
                            onClick={() => handleDeleteReport(report.id)}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-all duration-200 text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Generate Report Modal */}
          {showGenerateModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">Generate New Report</h3>
                    <button
                      onClick={() => setShowGenerateModal(false)}
                      className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Report Type</label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-200"
                      >
                        <option>Daily Activity</option>
                        <option>Weekly Performance</option>
                        <option>Customer Feedback</option>
                        <option>Staff Performance</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date</label>
                      <input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">End Date</label>
                      <input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => setShowGenerateModal(false)}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleGenerateReport}
                      className="flex-1 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-all duration-200 font-medium"
                    >
                      Generate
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
