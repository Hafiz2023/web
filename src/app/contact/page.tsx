/**
 * Contact Page
 * 
 * This page contains the contact form and contact information.
 * Users can send messages to the support team.
 */
'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                alert('Thank you for contacting us! We will get back to you shortly.');
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                alert('Failed to send message.');
            }
        } catch (e) {
            alert('Error sending message.');
        }
    }

    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            {/* Full Width Map Section */}
            <div style={{ width: '100%', height: '400px', background: '#e2e8f0' }}>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.566810377373!2d74.3342053151054!3d31.50915398137339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919045a5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sKalma%20Chowk%2C%20Lahore!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy">
                </iframe>
            </div>

            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', flex: 1 }}>
                <h1 className="heading" style={{ textAlign: 'center', marginBottom: '1rem' }}>Contact Us</h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {/* Contact Info */}
                    <div className="card">
                        <h2 className="subheading" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Get in Touch</h2>
                        <p style={{ color: '#64748b', marginBottom: '1rem' }}>
                            We are here to answer any questions you may have about our services. Reach out to us and we'll respond as soon as we can.
                        </p>
                        <div style={{ marginTop: '2rem' }}>
                            <p style={{ color: '#64748b', marginBottom: '0.5rem' }}><strong>Head Office:</strong> Kalma Chowk, Lahore.</p>
                            <p style={{ color: '#64748b', marginBottom: '0.5rem' }}><strong>Phone:</strong> 111-007-008</p>
                            <p style={{ color: '#64748b' }}><strong>Email:</strong> info@daewoo.com.pk</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="card">
                        <h2 className="subheading" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Send Message</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Name</label>
                                <input required className="input" placeholder="Your Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Email</label>
                                <input required type="email" className="input" placeholder="Your Email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Subject</label>
                                <input required className="input" placeholder="Inquiry Subject" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Message</label>
                                <textarea required className="input" style={{ minHeight: '120px', resize: 'vertical' }} placeholder="How can we help you?" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
