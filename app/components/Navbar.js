'use client'

import { useState } from 'react'
import { ShoppingCart, Search } from 'lucide-react'

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <nav style={{
      backgroundColor: '#3D1C02',
      padding: '15px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>

      <div style={{
        color: '#FFB800',
        fontSize: '1.8rem',
        fontWeight: 'bold'
      }}>
        🌍 SOKO
      </div>

      <div style={{
        display: 'flex',
        gap: '30px'
      }}>
        <a href="#" style={{ color: '#F5E6C8', textDecoration: 'none' }}>Fresh Market</a>
        <a href="#" style={{ color: '#F5E6C8', textDecoration: 'none' }}>Pantry</a>
        <a href="#" style={{ color: '#F5E6C8', textDecoration: 'none' }}>Butchery</a>
        <a href="#" style={{ color: '#F5E6C8', textDecoration: 'none' }}>Beverages</a>
        <a href="#" style={{ color: '#F5E6C8', textDecoration: 'none' }}>Household</a>
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <ShoppingCart size={24} color='#FFB800' />
      </div>

    </nav>
  )
}