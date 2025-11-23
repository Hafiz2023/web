'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
                <h1 className="heading" style={{ textAlign: 'center' }}>About Us</h1>
                <div className="card" style={{ marginTop: '2rem' }}>
                    <p style={{ lineHeight: '1.8', color: '#475569', marginBottom: '1rem' }}>
                        Welcome to <strong>Daewoo Express</strong>, the pioneer of luxury bus travel in Pakistan. Since our inception, we have been committed to providing safe, reliable, and comfortable transportation services to millions of passengers across the country.
                    </p>
                    <p style={{ lineHeight: '1.8', color: '#475569', marginBottom: '1rem' }}>
                        Our fleet consists of state-of-the-art buses equipped with modern amenities, ensuring a pleasant journey for our valued customers. We operate on major routes connecting all major cities, including Lahore, Islamabad, Karachi, Multan, Faisalabad, and Peshawar.
                    </p>
                    <h2 className="subheading" style={{ color: 'var(--primary)', marginTop: '2rem' }}>Our Mission</h2>
                    <p style={{ lineHeight: '1.8', color: '#475569' }}>
                        To revolutionize the transport industry in Pakistan by setting new standards of safety, punctuality, and customer service.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
