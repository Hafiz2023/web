/**
 * Services Page
 * 
 * This page lists all the services offered by the company.
 * It uses ServiceCard components to link to detailed service pages.
 */
'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceCard from '@/components/services/ServiceCard';

export default function Services() {
    const services = [
        { title: 'Luxury Travel', icon: '🚌', description: 'Experience premium comfort with our luxury buses featuring reclining seats and ample legroom.', href: '/services/travel' },
        { title: 'Cargo Service', icon: '📦', description: 'Fast and secure cargo delivery across Pakistan with real-time tracking.', href: '/services/cargo' },
        { title: 'Online Booking', icon: '💻', description: 'Convenient online ticketing system available 24/7 via our website and mobile app.', href: '/services/online-booking' },
        { title: 'Corporate Hire', icon: '🤝', description: 'Specialized transport solutions for corporate events and employee commuting.', href: '/services/corporate' },
    ];

    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
                <h1 className="heading" style={{ textAlign: 'center', marginBottom: '1rem' }}>Our Services</h1>
                <p style={{ textAlign: 'center', color: '#64748b', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
                    We offer a wide range of transport and logistics solutions tailored to your needs.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {services.map((s, i) => (
                        <ServiceCard key={i} {...s} />
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
