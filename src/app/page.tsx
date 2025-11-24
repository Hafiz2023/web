/**
 * Home Page
 * 
 * This is the landing page of the application.
 * It features a hero slider, booking form, features section, and popular routes.
 */
'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BookingForm from '@/components/home/BookingForm';
import HeroSlider from '@/components/home/HeroSlider';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />

      <section className={styles.hero}>
        <HeroSlider />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="animate-fade-in">
            <h1 className="heading" style={{ color: 'white', marginBottom: '1rem', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              Travel with Confidence
            </h1>
            <p className="subheading" style={{ color: 'rgba(255,255,255,0.95)', maxWidth: '600px', margin: '0 auto', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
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
            {[
              { id: 1, route: 'Lahore to Karachi', price: 'Rs. 5500', duration: '18 Hours', image: '/images/bus1.jpg' },
              { id: 2, route: 'Lahore to Islamabad', price: 'Rs. 2200', duration: '4 Hours', image: '/images/bus2.jpg' },
              { id: 3, route: 'Lahore to Faisalabad', price: 'Rs. 1100', duration: '2.5 Hours', image: '/images/bus3.jpg' },
            ].map((item) => (
              <div key={item.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ height: '150px', position: 'relative' }}>
                  <img
                    src={item.image}
                    alt={item.route}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>{item.route}</h3>
                    <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>{item.price}</span>
                  </div>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>Luxury | {item.duration} | Non-stop</p>
                  <Link href="/schedule" className="btn btn-outline" style={{ width: '100%', textAlign: 'center', display: 'block' }}>Book Now</Link>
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
