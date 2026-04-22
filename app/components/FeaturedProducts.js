'use client'

import { useState } from 'react'
import { ShoppingCart, Star } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Fresh Sukuma Wiki',
    category: 'Fresh Market',
    price: 50,
    rating: 4.8,
    reviews: 124,
    emoji: '🥬',
    badge: 'Best Seller',
    badgeColor: '#2D5016'
  },
  {
    id: 2,
    name: 'Ugali Flour 2kg',
    category: 'Cereals & Legumes',
    price: 120,
    rating: 4.9,
    reviews: 89,
    emoji: '🌽',
    badge: 'Popular',
    badgeColor: '#C1440E'
  },
  {
    id: 3,
    name: 'Fresh Whole Milk',
    category: 'Dairy & Eggs',
    price: 80,
    rating: 4.7,
    reviews: 56,
    emoji: '🥛',
    badge: 'Fresh Today',
    badgeColor: '#1E6B8A'
  },
  {
    id: 4,
    name: 'Tilapia Fish',
    category: 'Butchery',
    price: 350,
    rating: 4.6,
    reviews: 43,
    emoji: '🐟',
    badge: 'Fresh',
    badgeColor: '#8B1A1A'
  },
  {
    id: 5,
    name: 'Kunde Beans 1kg',
    category: 'Cereals & Legumes',
    price: 90,
    rating: 4.5,
    reviews: 67,
    emoji: '🫘',
    badge: 'Local',
    badgeColor: '#8B6914'
  },
  {
    id: 6,
    name: 'Ripe Tomatoes',
    category: 'Fresh Market',
    price: 60,
    rating: 4.8,
    reviews: 98,
    emoji: '🍅',
    badge: 'Farm Fresh',
    badgeColor: '#2D5016'
  },
  {
    id: 7,
    name: 'Chapati Flour 2kg',
    category: 'Bakery',
    price: 140,
    rating: 4.7,
    reviews: 112,
    emoji: '🫓',
    badge: 'Popular',
    badgeColor: '#8B6914'
  },
  {
    id: 8,
    name: 'Mango Juice 1L',
    category: 'Beverages',
    price: 110,
    rating: 4.6,
    reviews: 78,
    emoji: '🥭',
    badge: 'Refreshing',
    badgeColor: '#1E6B8A'
  },
]

export default function FeaturedProducts() {
  const [cart, setCart] = useState([])
  const [added, setAdded] = useState(null)

  const addToCart = (product) => {
    setCart([...cart, product])
    setAdded(product.id)
    setTimeout(() => setAdded(null), 1500)
  }

  return (
    <section style={{
      backgroundColor: '#F5E6C8',
      padding: '80px 40px',
      textAlign: 'center'
    }}>

      {/* SECTION HEADER */}
      <div style={{ marginBottom: '60px' }}>
        <span style={{
          backgroundColor: '#C1440E',
          color: 'white',
          padding: '6px 20px',
          borderRadius: '25px',
          fontSize: '0.85rem',
          fontWeight: '700',
          letterSpacing: '2px'
        }}>
          ⭐ FEATURED PRODUCTS
        </span>

        <h2 style={{
          color: '#3D1C02',
          fontSize: '2.5rem',
          fontWeight: '800',
          marginTop: '20px',
          marginBottom: '10px'
        }}>
          Fresh Picks of
          <span style={{ color: '#C1440E' }}> the Day</span>
        </h2>

        <p style={{
          color: '#8B6355',
          fontSize: '1.1rem',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          Handpicked fresh products from local farmers
          and suppliers delivered to your door.
        </p>
      </div>

      {/* PRODUCTS GRID */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '25px',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              backgroundColor: 'white',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >

            {/* PRODUCT IMAGE */}
            <div style={{
              backgroundColor: '#FDFAF4',
              padding: '30px',
              fontSize: '4rem',
              textAlign: 'center',
              position: 'relative'
            }}>
              {product.emoji}

              {/* BADGE */}
              <span style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: product.badgeColor,
                color: 'white',
                padding: '4px 10px',
                borderRadius: '15px',
                fontSize: '0.7rem',
                fontWeight: '700'
              }}>
                {product.badge}
              </span>
            </div>

            {/* PRODUCT INFO */}
            <div style={{ padding: '20px' }}>

              <p style={{
                color: '#8B6355',
                fontSize: '0.75rem',
                marginBottom: '5px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                {product.category}
              </p>

              <h3 style={{
                color: '#3D1C02',
                fontSize: '1rem',
                fontWeight: '700',
                marginBottom: '8px'
              }}>
                {product.name}
              </h3>

              {/* RATING */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                marginBottom: '15px'
              }}>
                <Star size={14} color='#FFB800' fill='#FFB800' />
                <span style={{
                  color: '#3D1C02',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>
                  {product.rating}
                </span>
                <span style={{
                  color: '#8B6355',
                  fontSize: '0.8rem'
                }}>
                  ({product.reviews})
                </span>
              </div>

              {/* PRICE AND BUTTON */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  color: '#C1440E',
                  fontSize: '1.2rem',
                  fontWeight: '800'
                }}>
                  KSH {product.price}
                </span>

                <button
                  onClick={() => addToCart(product)}
                  style={{
                    backgroundColor: added === product.id ? '#2D5016' : '#C1440E',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    transition: 'background-color 0.3s ease'
                  }}
                >
                  <ShoppingCart size={14} />
                  {added === product.id ? '✓ Added!' : 'Add'}
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* CART SUMMARY */}
      {cart.length > 0 && (
        <div style={{
          marginTop: '40px',
          backgroundColor: '#3D1C02',
          color: 'white',
          padding: '20px 40px',
          borderRadius: '15px',
          display: 'inline-block'
        }}>
          🛒 {cart.length} item{cart.length > 1 ? 's' : ''} in cart —
          KSH {cart.reduce((total, item) => total + item.price, 0)}
        </div>
      )}

    </section>
  )
}