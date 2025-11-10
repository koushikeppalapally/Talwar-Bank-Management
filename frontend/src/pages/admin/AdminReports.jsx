import React, { useState, useEffect } from 'react'
import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'

export default function AdminReports() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [reports, setReports] = useState([])
  const [reportType, setReportType] = useState('transaction')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  useEffect(() => {
    loadReports()
  }, [])

  const loadReports = () => {
    const data = JSON.parse(localStorage.getItem('reports') || '[]')
    setReports(data)
  }

  const handleGenerateReport = () => {
    if (!startDate || !endDate) {
      alert('Please select both start and end dates')
      return
    }

    const newReport = {
      id: Date.now(),
      type: reportType,
      startDate,
      endDate,
      generatedOn: new Date().toLocaleDateString(),
      generatedTime: new Date().toLocaleTimeString(),
      summary: generateReportSummary(reportType)
    }

    const allReports = JSON.parse(localStorage.getItem('reports') || '[]')
    allReports.unshift(newReport)
    localStorage.setItem('reports', JSON.stringify(allReports))
    loadReports()

    setStartDate('')
    setEndDate('')
    alert('Report generated successfully!')
  }

  const generateReportSummary = (type) => {
    const summaries = {
      transaction: `Total Transactions: ${Math.floor(Math.random() * 500) + 100}, Total Value: ₹${Math.floor(Math.random() * 1000000) + 100000}`,
      revenue: `Total Revenue: ₹${Math.floor(Math.random() * 5000000) + 500000}, Growth: ${Math.floor(Math.random() * 30) + 5}%`,
      performance: `Overall Score: ${Math.floor(Math.random() * 40) + 60}%, Top Branch: ${Math.random() > 0.5 ? 'Downtown' : 'Uptown'}`
    }
    return summaries[type] || 'Report Summary'
  }

  const handleDeleteReport = (reportId) => {
    if (window.confirm('Delete this report?')) {
      const allReports = JSON.parse(localStorage.getItem('reports') || '[]')
      const filtered = allReports.filter(r => r.id !== reportId)
      localStorage.setItem('reports', JSON.stringify(filtered))
      loadReports()
    }
  }

  const handleDownloadReport = (report) => {
    const reportContent = `
TALWAR BANK - ${report.type.toUpperCase()} REPORT
Generated: ${report.generatedOn} ${report.generatedTime}
Period: ${report.startDate} to ${report.endDate}

SUMMARY:
${report.summary}

Report generated from Talwar Bank Management System
    `
    
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportContent))
    element.setAttribute('download', `report-${report.id}.txt`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">System Reports</h1>
            <p className="text-gray-600 mt-1">Generate and download business reports</p>
          </div>

          {/* Generate Report Section */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Generate New Report</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
              >
                <option value="transaction">Transaction Report</option>
                <option value="revenue">Revenue Report</option>
                <option value="performance">Performance Report</option>
              </select>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
              />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
              />
              <button
                onClick={handleGenerateReport}
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition"
              >
                📊 Generate
              </button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Total Reports</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">{reports.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">This Month</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">
                {reports.filter(r => {
                  const month = new Date().getMonth()
                  const year = new Date().getFullYear()
                  const rDate = new Date(r.generatedOn)
                  return rDate.getMonth() === month && rDate.getFullYear() === year
                }).length}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Last Generated</h3>
              <p className="text-lg font-bold text-orange-500 mt-2">
                {reports.length > 0 ? reports[0].generatedOn : 'None'}
              </p>
            </div>
          </div>

          {/* Reports Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Type</th>
                  <th className="px-6 py-4 text-left">Date Range</th>
                  <th className="px-6 py-4 text-left">Generated On</th>
                  <th className="px-6 py-4 text-left">Summary</th>
                  <th className="px-6 py-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-800 capitalize">{report.type}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{report.startDate} to {report.endDate}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{report.generatedOn}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm truncate max-w-xs">{report.summary}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDownloadReport(report)}
                        className="text-green-500 hover:text-green-700 mr-4 font-medium"
                      >
                        ⬇️ Download
                      </button>
                      <button
                        onClick={() => handleDeleteReport(report.id)}
                        className="text-red-500 hover:text-red-700 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {reports.length === 0 && (
              <div className="p-8 text-center text-gray-600">
                <p>No reports generated yet. Use the form above to generate one.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
