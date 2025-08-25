import React from 'react'
import { NavLink } from 'react-router-dom'
import WalletButton from '../auth/WalletButton'

export default function NavBar() {
  return (
    <div className='bg-blue-900 px-10 py-3 flex items-center justify-between font-semibold'>
      <div className=''>
        <h3>AfroBlocks (AFB)</h3>
      </div>
      <div className='flex items-center gap-10'>
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/dashboard'>Dashboard</NavLink>
      </div>
      <div className=''>
        <WalletButton />
      </div>
    </div>
  );
}
