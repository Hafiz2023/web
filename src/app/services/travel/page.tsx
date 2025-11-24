/**
 * Travel Service Page
 * 
 * This page details the luxury travel services offered by the company.
 */
'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';

export default function TravelService() {
    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />

            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(rgba(30, 58, 138, 0.9), rgba(30, 58, 138, 0.8)), url(https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '6rem 1rem',
                textAlign: 'center',
                color: 'white'
            }}>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="heading"
                    style={{ color: 'white', marginBottom: '1rem' }}
                >
                    Luxury Travel Service
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="subheading"
                    style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '700px', margin: '0 auto' }}
                >
                    Redefining road travel with premium comfort, safety, and punctuality.
                </motion.p>
            </section>

            {/* Details Section */}
            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 style={{ fontSize: '2rem', color: '#1e293b', marginBottom: '1.5rem', fontWeight: 'bold' }}>Unmatched Comfort</h2>
                        <p style={{ color: '#64748b', lineHeight: '1.8', marginBottom: '1rem' }}>
                            Our fleet consists of the latest model buses equipped with state-of-the-art amenities. Enjoy extra legroom, reclining seats, and personal entertainment systems on every journey.
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {['Reclining Leather Seats', 'Free Wi-Fi & Charging Ports', 'On-board Refreshments', 'Climate Control'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', color: '#475569' }}>
                                    <span style={{ color: 'var(--secondary)', marginRight: '0.5rem' }}>✓</span> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2071&auto=format&fit=crop"
                            alt="Bus Interior"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
