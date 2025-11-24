/**
 * Login Page
 * 
 * This page allows users to log in to their accounts.
 * It supports email/password login and provides a mock Google login option.
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        // Mock login for demo if API fails
        if (email === 'admin@example.com' && password === 'admin') {
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userRole', 'admin');
            router.push('/dashboard');
            return;
        }
        if (email === 'user@example.com' && password === 'user') {
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userRole', 'user');
            router.push('/user-dashboard');
            return;
        }

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();

            if (res.ok && data.success) {
                localStorage.setItem('userEmail', data.data.email);
                localStorage.setItem('userRole', data.data.role);

                if (data.data.role === 'admin') {
                    router.push('/dashboard');
                } else {
                    router.push('/user-dashboard');
                }
            } else {
                alert('Invalid credentials');
            }
        } catch (e) {
            alert('Login error');
        }
    }

    return (
        <main style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                <div className="card" style={{ width: '100%', maxWidth: '400px', background: 'white' }}>
                    <h1 className="heading" style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>Login</h1>
                    <form onSubmit={handleLogin}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Email</label>
                            <input
                                className="input"
                                placeholder="Email"
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Password</label>
                            <input
                                className="input"
                                placeholder="Password"
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>Sign In</button>
                    </form>

                    <div style={{ margin: '1.5rem 0', textAlign: 'center', position: 'relative' }}>
                        <hr style={{ border: '0', borderTop: '1px solid #e2e8f0' }} />
                        <span style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: 'white', padding: '0 0.5rem', color: '#94a3b8', fontSize: '0.85rem' }}>OR</span>
                    </div>

                    <button
                        type="button"
                        className="btn"
                        style={{ width: '100%', padding: '0.75rem', background: 'white', border: '1px solid #cbd5e1', color: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                        onClick={() => {
                            // Mock Google Login
                            localStorage.setItem('userEmail', 'google-user@gmail.com');
                            localStorage.setItem('userRole', 'user');
                            router.push('/user-dashboard');
                        }}
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fillRule="evenodd" fill="#4285F4"></path>
                            <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.715H.957v2.332A8.997 8.997 0 0 0 9 18z" fillRule="evenodd" fill="#34A853"></path>
                            <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fillRule="evenodd" fill="#FBBC05"></path>
                            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.159 6.656 3.58 9 3.58z" fillRule="evenodd" fill="#EA4335"></path>
                        </svg>
                        Continue with Google
                    </button>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
                        <p>Admin: <b>admin@example.com</b> / <b>admin</b></p>
                        <p>User: <b>user@example.com</b> / <b>user</b></p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
