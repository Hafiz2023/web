'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />

      <section className={styles.hero}>
        <div className="container">
          <div className="animate-fade-in">
            <h1 className="heading" style={{ color: 'white', marginBottom: '1rem' }}>
              Travel with Confidence
            </h1>
            <p className="subheading" style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto' }}>
              Experience the most comfortable and safe journey across Pakistan with Daewoo Express.
            </p>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        <BookingForm />

        <div style={{ marginTop: '4rem' }}>
          <h2 className="heading" style={{ textAlign: 'center', fontSize: '2rem', color: '#1e293b' }}>
            Why Choose Us?
          </h2>
          <div className={styles.featuresGrid}>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚌</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Modern Fleet</h3>
              <p style={{ color: '#64748b' }}>Latest model buses with premium amenities.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🛡️</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Safe Travel</h3>
              <p style={{ color: '#64748b' }}>Top-notch safety standards and trained drivers.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚡</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Fast Booking</h3>
              <p style={{ color: '#64748b' }}>Easy online booking system with instant confirmation.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem' }}>
          <h2 className="heading" style={{ textAlign: 'center', fontSize: '2rem', color: '#1e293b' }}>
            Popular Routes
          </h2>
          <div className={styles.grid}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ height: '150px', background: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                  Bus Image
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>Lahore to Islamabad</h3>
                    <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>Rs. 2500</span>
                  </div>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>Luxury | 4 Hours | Non-stop</p>
                  <a href="/schedule" className="btn btn-outline" style={{ width: '100%', textAlign: 'center', display: 'block' }}>Book Now</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
