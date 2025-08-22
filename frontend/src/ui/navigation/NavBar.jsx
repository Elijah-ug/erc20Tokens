import React from 'react'
import { NavLink } from 'react-router-dom'
import WalletButton from '../auth/WalletButton'

export default function NavBar() {
  return (
      <div className="bg-gray-300 px-10 py-3 flex items-center justify-between">
          <div className="flex items-center gap-10">
              <NavLink to="/">Home</NavLink>
              <NavLink to="main">Main</NavLink>
              <NavLink to="/dashboard">Dashboard</NavLink>
          </div>
          <div className="">
              <WalletButton/>
          </div>
    </div>
  )
}
