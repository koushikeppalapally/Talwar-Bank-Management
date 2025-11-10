import React, { useState, useEffect } from 'react'
import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'

export default function AdminSettings() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [settings, setSettings] = useState({
    bankName: 'Talwar Bank',
    supportEmail: 'support@talwar.com',
    phone: '+91-1234-567-890',
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    backupFrequency: 'daily',
    twoFactorAuth: false,
    loginNotifications: true,
    ipWhitelist: false
  })

  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = () => {
    const savedSettings = JSON.parse(localStorage.getItem('settings') || '{}')
    if (Object.keys(savedSettings).length > 0) {
      setSettings(savedSettings)
    }
  }

  const handleSettingsChange = (field, value) => {
    setSettings({
      ...settings,
      [field]: value
    })
  }

  const handleSaveSettings = () => {
    localStorage.setItem('settings', JSON.stringify(settings))
    setSuccessMessage('Settings saved successfully!')
    setTimeout(() => setSuccessMessage(''), 3000)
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
          currentUser={{}}
        />
        <main className="flex-1 p-8 bg-gray-700 overflow-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">System Settings</h1>
            <p className="text-gray-600 mt-1">Configure and manage system preferences</p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
              {successMessage}
            </div>
          )}

          {/* Settings Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* General Settings */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">🔧 General Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={settings.bankName}
                    onChange={(e) => handleSettingsChange('bankName', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Support Email</label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) => handleSettingsChange('supportEmail', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={settings.phone}
                    onChange={(e) => handleSettingsChange('phone', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <button
                  onClick={handleSaveSettings}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition"
                >
                  💾 Save Changes
                </button>
              </div>
            </div>

            {/* Security Settings */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">🔒 Security Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Two-Factor Authentication</label>
                  <input
                    type="checkbox"
                    checked={settings.twoFactorAuth}
                    onChange={(e) => handleSettingsChange('twoFactorAuth', e.target.checked)}
                    className="w-5 h-5 accent-orange-500 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Login Notifications</label>
                  <input
                    type="checkbox"
                    checked={settings.loginNotifications}
                    onChange={(e) => handleSettingsChange('loginNotifications', e.target.checked)}
                    className="w-5 h-5 accent-orange-500 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">IP Whitelist</label>
                  <input
                    type="checkbox"
                    checked={settings.ipWhitelist}
                    onChange={(e) => handleSettingsChange('ipWhitelist', e.target.checked)}
                    className="w-5 h-5 accent-orange-500 cursor-pointer"
                  />
                </div>
                <button
                  onClick={handleSaveSettings}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition"
                >
                  � Save Security Settings
                </button>
              </div>
            </div>
          </div>

          {/* System Preferences */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">⚙️ System Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Session Timeout (minutes)</label>
                <input
                  type="number"
                  value={settings.sessionTimeout}
                  onChange={(e) => handleSettingsChange('sessionTimeout', parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Max Login Attempts</label>
                <input
                  type="number"
                  value={settings.maxLoginAttempts}
                  onChange={(e) => handleSettingsChange('maxLoginAttempts', parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data Backup Frequency</label>
                <select
                  value={settings.backupFrequency}
                  onChange={(e) => handleSettingsChange('backupFrequency', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleSaveSettings}
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded-lg transition"
            >
              💾 Save Preferences
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
