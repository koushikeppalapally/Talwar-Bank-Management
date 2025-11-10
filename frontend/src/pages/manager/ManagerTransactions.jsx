import React, { useState, useEffect } from 'react'
import ManagerHeader from '../../components/ManagerHeader'
import ManagerSidebar from '../../components/ManagerSidebar'

export default function ManagerTransactions() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [transactions, setTransactions] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [formData, setFormData] = useState({
    fromAccount: '',
    toAccount: '',
    amount: 0,
    transactionType: 'Transfer',
    description: '',
    date: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    loadTransactions()
  }, [])

  const loadTransactions = () => {
    const data = JSON.parse(localStorage.getItem('transactions') || '[]')
    setTransactions(data.sort((a, b) => new Date(b.date) - new Date(a.date)))
  }

  const handleAddClick = () => {
    setFormData({
      fromAccount: '',
      toAccount: '',
      amount: 0,
      transactionType: 'Transfer',
      description: '',
      date: new Date().toISOString().split('T')[0]
    })
    setShowAddModal(true)
  }

  const handleViewDetails = (transaction) => {
    setSelectedTransaction(transaction)
    setShowDetailModal(true)
  }

  const handleSaveTransaction = () => {
    if (!formData.fromAccount || !formData.toAccount || !formData.amount) {
      alert('Please fill in all required fields')
      return
    }

    const newTransaction = {
      id: Date.now(),
      ...formData,
      amount: parseInt(formData.amount),
      status: 'Completed',
      createdAt: new Date().toLocaleString(),
      reference: 'TXN' + Date.now().toString().slice(-8).toUpperCase()
    }

    const allTransactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    allTransactions.push(newTransaction)
    localStorage.setItem('transactions', JSON.stringify(allTransactions))
    loadTransactions()
    setShowAddModal(false)
  }

  const handleDeleteTransaction = (transactionId) => {
    if (window.confirm('Are you sure you want to delete this transaction record?')) {
      const allTransactions = JSON.parse(localStorage.getItem('transactions') || '[]')
      const filtered = allTransactions.filter(t => t.id !== transactionId)
      localStorage.setItem('transactions', JSON.stringify(filtered))
      loadTransactions()
    }
  }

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
              <h1 className="text-3xl font-bold text-gray-800">Transactions</h1>
              <p className="text-gray-600 mt-1">View and manage transactions</p>
            </div>
            <button
              onClick={handleAddClick}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              ➕ New Transaction
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Total Transactions</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">{transactions.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Completed</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">
                {transactions.filter(t => t.status === 'Completed').length}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 text-sm font-medium">Total Amount</h3>
              <p className="text-3xl font-bold text-orange-500 mt-2">
                ₹{transactions.reduce((sum, t) => sum + (t.amount || 0), 0).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Reference</th>
                  <th className="px-6 py-4 text-left">Type</th>
                  <th className="px-6 py-4 text-left">From → To</th>
                  <th className="px-6 py-4 text-left">Amount</th>
                  <th className="px-6 py-4 text-left">Date</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">{transaction.reference}</td>
                    <td className="px-6 py-4 text-gray-600">{transaction.transactionType}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {transaction.fromAccount} → {transaction.toAccount}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-800">₹{transaction.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{transaction.date}</td>
                    <td className="px-6 py-4">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleViewDetails(transaction)}
                        className="text-blue-500 hover:text-blue-700 mr-4 font-medium"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteTransaction(transaction.id)}
                        className="text-red-500 hover:text-red-700 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {transactions.length === 0 && (
              <div className="p-8 text-center text-gray-600">
                <p>No transactions found. Click "➕ New Transaction" to create one.</p>
              </div>
            )}
          </div>

          {/* Add Transaction Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">New Transaction</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      From Account *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., ACC-1001"
                      value={formData.fromAccount}
                      onChange={(e) => setFormData({ ...formData, fromAccount: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      To Account *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., ACC-1002"
                      value={formData.toAccount}
                      onChange={(e) => setFormData({ ...formData, toAccount: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Amount (₹) *
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Transaction Type
                    </label>
                    <select
                      value={formData.transactionType}
                      onChange={(e) => setFormData({ ...formData, transactionType: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    >
                      <option value="Transfer">Transfer</option>
                      <option value="Deposit">Deposit</option>
                      <option value="Withdrawal">Withdrawal</option>
                      <option value="Loan">Loan Disbursement</option>
                      <option value="Check">Check Deposit</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      placeholder="Transaction notes"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                      rows="2"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={handleSaveTransaction}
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

          {/* Transaction Details Modal */}
          {showDetailModal && selectedTransaction && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Transaction Details</h2>
                
                <div className="space-y-4 bg-gray-50 p-4 rounded-lg mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Reference ID:</span>
                    <span className="font-mono font-bold text-gray-800">{selectedTransaction.reference}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium text-gray-800">{selectedTransaction.transactionType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">From:</span>
                    <span className="font-medium text-gray-800">{selectedTransaction.fromAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">To:</span>
                    <span className="font-medium text-gray-800">{selectedTransaction.toAccount}</span>
                  </div>
                  <div className="flex justify-between border-t pt-4">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-bold text-orange-500 text-lg">₹{selectedTransaction.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="text-gray-800">{selectedTransaction.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="text-gray-800">{selectedTransaction.createdAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                      {selectedTransaction.status}
                    </span>
                  </div>
                  {selectedTransaction.description && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Notes:</span>
                      <span className="text-gray-800">{selectedTransaction.description}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg font-medium transition"
                  >
                    ✕ Close
                  </button>
                  <button
                    onClick={() => {
                      alert('Receipt printed!')
                      setShowDetailModal(false)
                    }}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-medium transition"
                  >
                    🖨️ Print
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
