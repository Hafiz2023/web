/**
 * User Dashboard Page
 * 
 * This page displays the user's booking history and profile information.
 * It allows users to view their past and upcoming trips.
 */
'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

export default function UserDashboard() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'upcoming' | 'history'>('upcoming');

    useEffect(() => {
        const userEmail = localStorage.getItem('userEmail');
        if (!userEmail) {
            window.location.href = '/login';
            return;
        }

        fetch('/api/orders')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    // Filter orders for current user
                    const userOrders = data.data.filter((o: any) => o.user === userEmail || o.email === userEmail);
                    setOrders(userOrders);
                }
                setLoading(false);
            });
    }, []);

    const now = new Date();
    const upcomingOrders = orders.filter(o => new Date(o.travelDate) >= now);
    const historyOrders = orders.filter(o => new Date(o.travelDate) < now);

    const displayOrders = activeTab === 'upcoming' ? upcomingOrders : historyOrders;

    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
                <h1 className="heading" style={{ marginBottom: '2rem' }}>My Dashboard</h1>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #e2e8f0' }}>
                    <button
                        onClick={() => setActiveTab('upcoming')}
                        style={{
                            padding: '1rem',
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === 'upcoming' ? '2px solid var(--primary)' : 'none',
                            fontWeight: activeTab === 'upcoming' ? 'bold' : 'normal',
                            color: activeTab === 'upcoming' ? 'var(--primary)' : '#64748b',
                            cursor: 'pointer'
                        }}
                    >
                        Upcoming Trips
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        style={{
                            padding: '1rem',
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === 'history' ? '2px solid var(--primary)' : 'none',
                            fontWeight: activeTab === 'history' ? 'bold' : 'normal',
                            color: activeTab === 'history' ? 'var(--primary)' : '#64748b',
                            cursor: 'pointer'
                        }}
                    >
                        Travel History
                    </button>
                </div>

                {loading ? <p>Loading bookings...</p> : (
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {displayOrders.length === 0 ? (
                            <p style={{ color: '#64748b' }}>No {activeTab} bookings found.</p>
                        ) : (
                            displayOrders.map(order => (
                                <div key={order._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                                        <div>
                                            <h3 style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>{order.from} ➝ {order.to}</h3>
                                            <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
                                                {new Date(order.travelDate).toLocaleDateString()} | {order.travelTime}
                                            </p>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <span style={{
                                                background: order.status === 'confirmed' ? '#dcfce7' : '#fef9c3',
                                                color: order.status === 'confirmed' ? '#166534' : '#854d0e',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '999px',
                                                fontSize: '0.85rem',
                                                fontWeight: '600'
                                            }}>
                                                {order.status.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>

                                    <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                        <div>
                                            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Passenger</p>
                                            <p style={{ fontWeight: '500' }}>{order.name}</p>
                                            <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>CNIC: {order.cnic || 'N/A'}</p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Seats</p>
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                                {order.seatDetails && order.seatDetails.length > 0 ? (
                                                    order.seatDetails.map((s: any, i: number) => (
                                                        <span key={i} style={{ fontSize: '0.9rem', background: '#f1f5f9', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>
                                                            {s.seat}({s.gender === 'male' ? 'M' : 'F'})
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span>{order.seats.join(', ')}</span>
                                                )}
                                            </div>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Total Amount</p>
                                            <p style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Rs. {order.totalAmount}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
