import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './sidebar/Sidebar';

function AdminLayout() {
  return (
    <main className="flex flex-col h-screen">
      <div className="flex flex-1 overflow-hidden">
        <div className="flex hidden md:block lg:block">
          <Sidebar />
        </div>
        <div className="flex flex-1 flex-col">
          <div className="flex flex-1 overflow-y-auto paragraph">
            <Outlet />
          </div>
        </div>
      </div>
    </main>
  )
}

export default AdminLayout
