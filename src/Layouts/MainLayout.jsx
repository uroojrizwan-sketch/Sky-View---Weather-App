import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import Notifier from "../components/Notifier"

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen flex relative app-background">

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 min-w-0 min-h-screen relative z-10">

        {/* Navbar */}
        <div className="relative z-50">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
        </div>

        <Notifier />

        {/* Page Content */}
        <main className="relative z-0 p-4 sm:p-6 lg:px-8 lg:pb-10 w-full max-w-[1400px] mx-auto">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default MainLayout