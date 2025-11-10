import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function AdminSidebar({ isOpen, onClose }) {
  const [activeMenu, setActiveMenu] = useState(null)

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '📊',
      href: '/admin/dashboard',
    },
    {
      id: 'requests',
      label: 'Access Requests',
      icon: '📋',
      href: '/admin/requests',
      badge: true,
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      href: '/admin/profile',
    },
    {
      id: 'managers',
      label: 'Managers',
      icon: '👥',
      href: '/admin/managers',
    },
    {
      id: 'branches',
      label: 'Branches',
      icon: '🏢',
      href: '/admin/branches',
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: '📈',
      href: '/admin/reports',
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '⚙️',
      href: '/admin/settings',
    },
  ]

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-gray-800 text-white shadow-xl transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } overflow-y-auto`}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚔️</span>
            <div>
              <h3 className="text-xl font-bold text-white">Talwar Bank</h3>
              <p className="text-xs text-orange-400 font-semibold">Admin Panel</p>
            </div>
          </div>
          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-all duration-200 cursor-pointer"
            title="Close Menu"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              onClick={() => {
                setActiveMenu(item.id)
                onClose()
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeMenu === item.id
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-orange-400'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  5
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700 bg-gray-900">
          <p className="text-xs text-gray-500 text-center">
            Talwar Bank Management System v1.0
          </p>
        </div>
      </div>
    </>
  )
}
