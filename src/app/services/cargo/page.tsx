/**
 * Cargo Service Page
 * 
 * This page details the cargo and logistics services offered by the company.
 */
'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';

export default function CargoService() {
    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />

            <section style={{
                background: 'linear-gradient(rgba(30, 58, 138, 0.9), rgba(30, 58, 138, 0.8)), url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop)',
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
                    Fast & Secure Cargo
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="subheading"
                    style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '700px', margin: '0 auto' }}
                >
                    Reliable logistics solutions for your business and personal needs.
                </motion.p>
            </section>

            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1566576912902-1d6db6b8d5cb?q=80&w=2070&auto=format&fit=crop"
                            alt="Cargo Logistics"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 style={{ fontSize: '2rem', color: '#1e293b', marginBottom: '1.5rem', fontWeight: 'bold' }}>Nationwide Delivery</h2>
                        <p style={{ color: '#64748b', lineHeight: '1.8', marginBottom: '1rem' }}>
                            We offer comprehensive cargo services connecting major cities across the country. Whether it's small parcels or bulk shipments, we ensure timely and safe delivery.
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {['Real-time Tracking', 'Door-to-Door Delivery', 'Secure Warehousing', 'Express Shipping'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', color: '#475569' }}>
                                    <span style={{ color: 'var(--secondary)', marginRight: '0.5rem' }}>✓</span> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
