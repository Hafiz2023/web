/**
 * Online Booking Service Page
 * 
 * This page details the online booking features and benefits.
 */
'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function OnlineBookingService() {
    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />

            <section style={{
                background: 'linear-gradient(rgba(30, 58, 138, 0.9), rgba(30, 58, 138, 0.8)), url(https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop)',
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
                    Seamless Online Booking
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="subheading"
                    style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '700px', margin: '0 auto' }}
                >
                    Book your tickets anytime, anywhere with our user-friendly platform.
                </motion.p>
            </section>

            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 style={{ fontSize: '2rem', color: '#1e293b', marginBottom: '1.5rem', fontWeight: 'bold' }}>Digital Convenience</h2>
                        <p style={{ color: '#64748b', lineHeight: '1.8', marginBottom: '1rem' }}>
                            Skip the queues and book your seat in seconds. Our secure online booking system supports multiple payment methods and gives you instant confirmation.
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                            {['24/7 Availability', 'Secure Payments', 'Seat Selection', 'Instant E-Ticket'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', color: '#475569' }}>
                                    <span style={{ color: 'var(--secondary)', marginRight: '0.5rem' }}>✓</span> {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="/" className="btn btn-primary">Book Now</Link>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop"
                            alt="Online Booking"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
