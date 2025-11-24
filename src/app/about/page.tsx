/**
 * About Page
 * 
 * This page provides information about the company, its history, mission, and values.
 */
'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { Users, MapPin, Award, Shield, Clock, Heart } from 'lucide-react';

export default function About() {
    const stats = [
        { label: 'Years of Service', value: '25+', icon: <Clock size={24} /> },
        { label: 'Destinations', value: '50+', icon: <MapPin size={24} /> },
        { label: 'Happy Customers', value: '10M+', icon: <Users size={24} /> },
        { label: 'Awards Won', value: '15', icon: <Award size={24} /> },
    ];

    const values = [
        { title: 'Safety First', desc: 'We adhere to the highest safety standards with regular maintenance and trained drivers.', icon: <Shield size={32} /> },
        { title: 'Punctuality', desc: 'We value your time. Our buses depart and arrive on schedule, every time.', icon: <Clock size={32} /> },
        { title: 'Customer Care', desc: 'Our 24/7 customer support ensures you have a hassle-free travel experience.', icon: <Heart size={32} /> },
    ];

    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />

            {/* Hero Section */}
            <section style={{
                position: 'relative',
                height: '500px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: 'white',
                background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="heading" style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1rem' }}>About Daewoo Express</h1>
                    <p className="subheading" style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '700px', margin: '0 auto' }}>
                        Pioneering luxury travel in Pakistan since 1997.
                    </p>
                </motion.div>
            </section>

            {/* Stats Section */}
            <div className="container" style={{ marginTop: '-4rem', position: 'relative', zIndex: 10 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem',
                    background: 'white',
                    padding: '3rem',
                    borderRadius: '1rem',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }}>
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            style={{ textAlign: 'center' }}
                        >
                            <div style={{ color: 'var(--primary)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>{stat.icon}</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1e293b' }}>{stat.value}</div>
                            <div style={{ color: '#64748b', fontWeight: '600' }}>{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Story Section */}
            <div className="container" style={{ padding: '6rem 1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="heading" style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>Our Journey</h2>
                        <p style={{ lineHeight: '1.8', color: '#475569', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                            Welcome to <strong>Daewoo Express</strong>, the pioneer of luxury bus travel in Pakistan. Since our inception, we have been committed to providing safe, reliable, and comfortable transportation services to millions of passengers across the country.
                        </p>
                        <p style={{ lineHeight: '1.8', color: '#475569', fontSize: '1.1rem' }}>
                            Our fleet consists of state-of-the-art buses equipped with modern amenities, ensuring a pleasant journey for our valued customers. We operate on major routes connecting all major cities, including Lahore, Islamabad, Karachi, Multan, Faisalabad, and Peshawar.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ position: 'relative' }}
                    >
                        <div style={{ position: 'absolute', top: '-20px', left: '-20px', width: '100px', height: '100px', background: 'var(--secondary)', borderRadius: '50%', zIndex: -1 }}></div>
                        <img
                            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
                            alt="Bus Journey"
                            style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
                        />
                    </motion.div>
                </div>
            </div>

            {/* Values Section */}
            <section style={{ background: '#eff6ff', padding: '6rem 1rem' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 className="heading">Why Choose Us?</h2>
                        <p className="subheading" style={{ maxWidth: '600px', margin: '1rem auto 0' }}>Our core values define who we are and how we serve you.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {values.map((val, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="card"
                                style={{ textAlign: 'center', padding: '3rem' }}
                            >
                                <div style={{
                                    width: '70px', height: '70px', background: 'var(--primary)', color: 'white',
                                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 1.5rem'
                                }}>
                                    {val.icon}
                                </div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{val.title}</h3>
                                <p style={{ color: '#64748b' }}>{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
