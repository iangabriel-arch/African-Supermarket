'use client'

const categories = [
  { icon: '🥬', name: 'Fresh Market', description: 'Fruits, Vegetables & Herbs', color: '#2D5016' },
  { icon: '🥩', name: 'Butchery', description: 'Beef, Chicken & Seafood', color: '#8B1A1A' },
  { icon: '🫙', name: 'Pantry', description: 'Grains, Oils & Spices', color: '#8B6355' },
  { icon: '🧃', name: 'Beverages', description: 'Juices, Water & Tea', color: '#1E6B8A' },
  { icon: '🧴', name: 'Household', description: 'Cleaning & Kitchen', color: '#4A4A8A' },
  { icon: '🍞', name: 'Bakery', description: 'Bread, Cakes & Mandazi', color: '#8B6914' },
  { icon: '🥛', name: 'Dairy & Eggs', description: 'Milk, Cheese & Yoghurt', color: '#5C8A3C' },
  { icon: '👶', name: 'Baby & Family', description: 'Baby Food & Essentials', color: '#8A3C6E' },
  { icon: '🌾', name: 'Cereals & Legumes', description: 'Maize, Beans, Lentils, Rice & Sorghum', color: '#C1440E' },
]

export default function Categories() {
  return (
    <section style={{
      backgroundColor: '#FDFAF4',
      padding: '80px 40px',
      textAlign: 'center'
    }}>

      {/* SECTION HEADER */}
      <div style={{ marginBottom: '60px' }}>
        <span style={{
          backgroundColor: '#FFB800',
          color: '#3D1C02',
          padding: '6px 20px',
          borderRadius: '25px',
          fontSize: '0.85rem',
          fontWeight: '700',
          letterSpacing: '2px'
        }}>
          🛍️ SHOP BY CATEGORY
        </span>

        <h2 style={{
          color: '#3D1C02',
          fontSize: '2.5rem',
          fontWeight: '800',
          marginTop: '20px',
          marginBottom: '10px'
        }}>
          Everything You Need,
          <span style={{ color: '#C1440E' }}> All in One Place</span>
        </h2>

        <p style={{
          color: '#8B6355',
          fontSize: '1.1rem',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          From fresh farm produce to household essentials —
          we have got you covered.
        </p>
      </div>

      {/* CATEGORIES GRID */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '25px',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        {categories.map((category) => (
          <div
            key={category.name}
            style={{
              backgroundColor: 'white',
              borderRadius: '20px',
              padding: '35px 20px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
              borderTop: `4px solid ${category.color}`,
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              fontSize: '3rem',
              marginBottom: '15px'
            }}>
              {category.icon}
            </div>

            <h3 style={{
              color: '#3D1C02',
              fontSize: '1.1rem',
              fontWeight: '700',
              marginBottom: '8px'
            }}>
              {category.name}
            </h3>

            <p style={{
              color: '#8B6355',
              fontSize: '0.85rem',
              lineHeight: '1.5'
            }}>
              {category.description}
            </p>

            <div style={{
              marginTop: '15px',
              color: category.color,
              fontSize: '0.85rem',
              fontWeight: '600'
            }}>
              Shop Now →
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}