'use client'

export default function Hero() {
  return (
    <section style={{
      backgroundColor: '#3D1C02',
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      textAlign: 'center',
      padding: '40px'
    }}>

      <div style={{
        backgroundColor: '#FFB800',
        color: '#3D1C02',
        padding: '6px 20px',
        borderRadius: '25px',
        fontSize: '0.85rem',
        fontWeight: '700',
        letterSpacing: '2px',
        marginBottom: '30px'
      }}>
        🌱 FRESH FROM THE MARKET
      </div>

      <h1 style={{
        color: '#F5E6C8',
        fontSize: '4rem',
        fontWeight: '800',
        lineHeight: '1.1',
        marginBottom: '20px',
        maxWidth: '700px'
      }}>
        The Heart of Africa,
        <span style={{ color: '#FFB800' }}> Delivered</span> to Your Door
      </h1>

      <p style={{
        color: '#D4861A',
        fontSize: '1.2rem',
        marginBottom: '40px',
        maxWidth: '500px',
        lineHeight: '1.8'
      }}>
        Fresh produce, authentic ingredients, and everyday essentials —
        all from the comfort of your home.
      </p>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <button style={{
          backgroundColor: '#C1440E',
          color: 'white',
          padding: '15px 35px',
          borderRadius: '8px',
          border: 'none',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          🛒 Shop Now
        </button>

        <button style={{
          backgroundColor: 'transparent',
          color: '#FFB800',
          padding: '15px 35px',
          borderRadius: '8px',
          border: '2px solid #FFB800',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          🌍 Explore Categories
        </button>
      </div>

      <div style={{
        display: 'flex',
        gap: '60px',
        marginTop: '80px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#FFB800', fontSize: '2rem', fontWeight: '800' }}>500+</div>
          <div style={{ color: '#F5E6C8', fontSize: '0.9rem' }}>Fresh Products</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#FFB800', fontSize: '2rem', fontWeight: '800' }}>50+</div>
          <div style={{ color: '#F5E6C8', fontSize: '0.9rem' }}>Local Suppliers</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#FFB800', fontSize: '2rem', fontWeight: '800' }}>24/7</div>
          <div style={{ color: '#F5E6C8', fontSize: '0.9rem' }}>Fast Delivery</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#FFB800', fontSize: '2rem', fontWeight: '800' }}>10K+</div>
          <div style={{ color: '#F5E6C8', fontSize: '0.9rem' }}>Happy Customers</div>
        </div>
      </div>

    </section>
  )
}