/**
 * Navbar Component
 * 
 * This component renders the main navigation bar of the application.
 * It includes the logo, navigation links (Home, Schedule, Services, Contact, etc.),
 * and handles responsive mobile menu toggling.
 */
'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.navbar}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
                <Link href="/" className={styles.logo}>
                    Daewoo<span style={{ color: 'var(--secondary)' }}>Express</span>
                </Link>

                <button className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)}>
                    ☰
                </button>

                <div className={`${styles.links} ${isOpen ? styles.open : ''}`}>
                    <Link href="/" className={styles.link} onClick={() => setIsOpen(false)}>Home</Link>
                    <Link href="/schedule" className={styles.link} onClick={() => setIsOpen(false)}>Schedule</Link>
                    <Link href="/services" className={styles.link} onClick={() => setIsOpen(false)}>Services</Link>
                    <Link href="/about" className={styles.link} onClick={() => setIsOpen(false)}>About Us</Link>
                    <Link href="/contact" className={styles.link} onClick={() => setIsOpen(false)}>Contact Us</Link>
                    <Link href="/user-dashboard" className={styles.link} onClick={() => setIsOpen(false)}>My Bookings</Link>
                    <Link href="/login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', textAlign: 'center' }} onClick={() => setIsOpen(false)}>Login</Link>
                </div>
            </div>
        </nav>
    );
}
