/**
 * Footer Component
 * 
 * This component renders the footer section of the application.
 * It displays company information, quick links, contact details, and copyright notice.
 */
import Link from 'next/link';

export default function Footer() {
    return (
        <footer style={{ background: '#0f172a', color: 'white', padding: '4rem 0 2rem' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--secondary)' }}>Daewoo Express</h3>
                        <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                            The most reliable and comfortable bus service in Pakistan. Connecting cities with safety and luxury.
                        </p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'white' }}>Quick Links</h3>
                        <ul style={{ listStyle: 'none', color: '#94a3b8' }}>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/">Home</Link></li>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/schedule">Bus Schedule</Link></li>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/about">About Us</Link></li>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/contact">Contact Support</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'white' }}>Contact Us</h3>
                        <p style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>PAK 0329-4078880</p>
                        <p style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>Email: info@daewooexpress.com.pk</p>
                        <p style={{ color: '#94a3b8' }}>Head Office: Lahore, Pakistan</p>
                    </div>
                </div>
                <div style={{ borderTop: '1px solid #334155', paddingTop: '2rem', textAlign: 'center', color: '#64748b' }}>
                    &copy; {new Date().getFullYear()} Hafiz Daewoo Express. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
