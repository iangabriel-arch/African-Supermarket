'use client'

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#3D1C02',
      color: '#F5E6C8',
      padding: '80px 40px 30px'
    }}>

      {/* TOP SECTION */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '40px',
        maxWidth: '1100px',
        margin: '0 auto',
        paddingBottom: '60px',
        borderBottom: '1px solid rgba(245, 230, 200, 0.2)'
      }}>

        {/* BRAND */}
        <div>
          <div style={{
            color: '#FFB800',
            fontSize: '2rem',
            fontWeight: 'bold',
            marginBottom: '15px'
          }}>
            🌍 SOKO
          </div>
          <p style={{
            color: '#D4861A',
            fontSize: '0.95rem',
            lineHeight: '1.8'
          }}>
            Fresh from the heart of Africa,
            delivered straight to your doorstep.
            Quality you can taste. Community you can feel.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 style={{
            color: '#FFB800',
            fontSize: '1.1rem',
            fontWeight: '700',
            marginBottom: '20px'
          }}>
            Quick Links
          </h3>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Fresh Market</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Butchery</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Pantry</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Beverages</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Household</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Bakery</a>
        </div>

        {/* CUSTOMER CARE */}
        <div>
          <h3 style={{
            color: '#FFB800',
            fontSize: '1.1rem',
            fontWeight: '700',
            marginBottom: '20px'
          }}>
            Customer Care
          </h3>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ My Account</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Track My Order</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Returns & Refunds</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ FAQs</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Privacy Policy</a>
          <a href="#" style={{ display: 'block', color: '#F5E6C8', textDecoration: 'none', marginBottom: '10px' }}>→ Terms of Service</a>
        </div>

        {/* CONTACT */}
        <div>
          <h3 style={{
            color: '#FFB800',
            fontSize: '1.1rem',
            fontWeight: '700',
            marginBottom: '20px'
          }}>
            Contact Us
          </h3>

          <p style={{ color: '#F5E6C8', marginBottom: '10px' }}>📍 Nairobi, Kenya</p>
          <p style={{ color: '#F5E6C8', marginBottom: '10px' }}>📱 +254 700 000 000</p>
          <p style={{ color: '#F5E6C8', marginBottom: '10px' }}>📧 hello@soko.co.ke</p>
          <p style={{ color: '#F5E6C8', marginBottom: '20px' }}>🕐 Mon - Sat: 8am - 8pm</p>

          <p style={{ color: '#FFB800', fontWeight: '600', marginBottom: '10px' }}>
            Get Weekly Deals 🎁
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              placeholder="Your email..."
              style={{
                backgroundColor: '#5C2E0A',
                border: 'none',
                borderRadius: '8px',
                padding: '10px 15px',
                color: '#F5E6C8',
                fontSize: '0.85rem',
                outline: 'none',
                flex: 1
              }}
            />
            <button style={{
              backgroundColor: '#C1440E',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 15px',
              cursor: 'pointer',
              fontWeight: '600'
            }}>
              Join
            </button>
          </div>
        </div>

      </div>

      {/* BOTTOM SECTION */}
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        paddingTop: '30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <p style={{ color: '#D4861A', fontSize: '0.9rem' }}>
          © 2024 SOKO African Supermarket. All rights reserved.
        </p>

        <div style={{ display: 'flex', gap: '10px' }}>
          <span style={{ backgroundColor: '#5C2E0A', color: '#F5E6C8', padding: '5px 12px', borderRadius: '8px', fontSize: '0.8rem' }}>💳 M-Pesa</span>
          <span style={{ backgroundColor: '#5C2E0A', color: '#F5E6C8', padding: '5px 12px', borderRadius: '8px', fontSize: '0.8rem' }}>💳 Visa</span>
          <span style={{ backgroundColor: '#5C2E0A', color: '#F5E6C8', padding: '5px 12px', borderRadius: '8px', fontSize: '0.8rem' }}>💳 Mastercard</span>
        </div>
      </div>

    </footer>
  )
}