'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Services() {
    const services = [
        { title: 'Luxury Travel', icon: '🚌', desc: 'Experience premium comfort with our luxury buses featuring reclining seats and ample legroom.' },
        { title: 'Cargo Service', icon: '📦', desc: 'Fast and secure cargo delivery across Pakistan with real-time tracking.' },
        { title: 'Online Booking', icon: '💻', desc: 'Convenient online ticketing system available 24/7 via our website and mobile app.' },
        { title: 'Corporate Hire', icon: '🤝', desc: 'Specialized transport solutions for corporate events and employee commuting.' },
    ];

    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
                <h1 className="heading" style={{ textAlign: 'center' }}>Our Services</h1>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                    {services.map((s, i) => (
                        <div key={i} className="card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{s.icon}</div>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{s.title}</h3>
                            <p style={{ color: '#64748b' }}>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
