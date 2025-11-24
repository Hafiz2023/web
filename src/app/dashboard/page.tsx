/**
 * Dashboard Page
 * 
 * This is the admin dashboard for managing buses, orders, and users.
 * It is protected and should only be accessible to admin users.
 * It provides functionality to add/delete buses and view all orders.
 */
'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './dashboard.module.css';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('buses');
    const [buses, setBuses] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        number: '',
        seats: '',
        price: '',
        from: '',
        to: '',
        departureTime: '',
        description: ''
    });

    useEffect(() => {
        fetchBuses();
        fetchOrders();
    }, []);

    async function fetchBuses() {
        try {
            const res = await fetch('/api/buses');
            const data = await res.json();
            if (data.success) setBuses(data.data);
        } catch (e) { }
    }

    async function fetchOrders() {
        try {
            const res = await fetch('/api/orders');
            const data = await res.json();
            if (data.success) setOrders(data.data);
        } catch (e) { }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            const res = await fetch('/api/buses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                alert('Bus Added!');
                setFormData({
                    name: '', company: '', number: '', seats: '', price: '',
                    from: '', to: '', departureTime: '', description: ''
                });
                fetchBuses();
            } else {
                alert('Error adding bus');
            }
        } catch (e) {
            alert('Error adding bus');
        }
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure?')) return;
        try {
            const res = await fetch(`/api/buses?id=${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchBuses();
            }
        } catch (e) {
            alert('Error deleting bus');
        }
    }

    return (
        <div className={styles.dashboard}>
            <Navbar />
            <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <h1 className="heading" style={{ marginTop: '2rem' }}>Admin Dashboard</h1>

                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === 'buses' ? styles.active : ''}`}
                        onClick={() => setActiveTab('buses')}
                    >
                        Manage Buses
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'orders' ? styles.active : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        Orders
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'users' ? styles.active : ''}`}
                        onClick={() => setActiveTab('users')}
                    >
                        Users
                    </button>
                </div>

                {activeTab === 'buses' && (
                    <div className={styles.content}>
                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <h2 className="subheading" style={{ color: '#334155' }}>Add New Bus</h2>
                            <form onSubmit={handleSubmit}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                    <input className="input" placeholder="Bus Name (e.g. Luxury)" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                    <input className="input" placeholder="Company (e.g. Daewoo)" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} />
                                    <input className="input" placeholder="Bus Number" value={formData.number} onChange={e => setFormData({ ...formData, number: e.target.value })} />
                                    <input className="input" placeholder="Seats" type="number" value={formData.seats} onChange={e => setFormData({ ...formData, seats: e.target.value })} />
                                    <input className="input" placeholder="Price" type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />

                                    <select className="input" value={formData.from} onChange={e => setFormData({ ...formData, from: e.target.value })}>
                                        <option value="">From (City)</option>
                                        {["Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Gujranwala", "Sialkot", "Sargodha", "Bahawalpur", "Gujrat", "Sahiwal", "Okara", "Rahim Yar Khan", "Dera Ghazi Khan", "Muzaffargarh", "Sadiqabad", "Jhelum", "Sheikhupura", "Karachi", "Peshawar", "Quetta"].map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>

                                    <select className="input" value={formData.to} onChange={e => setFormData({ ...formData, to: e.target.value })}>
                                        <option value="">To (City)</option>
                                        {["Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Gujranwala", "Sialkot", "Sargodha", "Bahawalpur", "Gujrat", "Sahiwal", "Okara", "Rahim Yar Khan", "Dera Ghazi Khan", "Muzaffargarh", "Sadiqabad", "Jhelum", "Sheikhupura", "Karachi", "Peshawar", "Quetta"].map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                    <input className="input" placeholder="Departure Time" type="time" value={formData.departureTime} onChange={e => setFormData({ ...formData, departureTime: e.target.value })} />
                                </div>
                                <input className="input" placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                                <button type="submit" className="btn btn-secondary">Add Bus</button>
                            </form>
                        </div>

                        <div className={styles.grid}>
                            {buses.map(bus => (
                                <div key={bus._id} className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                        <div>
                                            <h3 style={{ color: 'var(--primary)' }}>{bus.company} - {bus.name}</h3>
                                            <p style={{ fontWeight: 'bold', margin: '0.5rem 0' }}>{bus.from} ➝ {bus.to}</p>
                                            <p style={{ color: '#64748b' }}>{bus.departureTime} | {bus.number}</p>
                                        </div>
                                        <span style={{ fontWeight: 'bold', color: 'var(--secondary)', fontSize: '1.2rem' }}>${bus.price}</span>
                                    </div>
                                    <button
                                        className="btn btn-outline"
                                        style={{ marginTop: '1rem', borderColor: '#ef4444', color: '#ef4444', padding: '0.5rem' }}
                                        onClick={() => handleDelete(bus._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className={styles.content}>
                        <h2 className="subheading">Recent Orders</h2>
                        {orders.length === 0 ? <p>No orders yet.</p> : (
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                                    <thead>
                                        <tr style={{ textAlign: 'left', borderBottom: '2px solid #e2e8f0', color: '#64748b' }}>
                                            <th style={{ padding: '1rem' }}>Passenger</th>
                                            <th style={{ padding: '1rem' }}>Contact</th>
                                            <th style={{ padding: '1rem' }}>Route</th>
                                            <th style={{ padding: '1rem' }}>Date</th>
                                            <th style={{ padding: '1rem' }}>Seats</th>
                                            <th style={{ padding: '1rem' }}>Total</th>
                                            <th style={{ padding: '1rem' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.map(order => (
                                            <tr key={order._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                                <td style={{ padding: '1rem' }}>
                                                    <div style={{ fontWeight: '600' }}>{order.name}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{order.email}</div>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div>{order.mobile}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{order.city}</div>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div>{order.from} ➝ {order.to}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{order.travelTime}</div>
                                                </td>
                                                <td style={{ padding: '1rem' }}>{new Date(order.travelDate).toLocaleDateString()}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    {order.seatDetails && order.seatDetails.length > 0 ? (
                                                        order.seatDetails.map((s: any, i: number) => (
                                                            <span key={i} style={{
                                                                display: 'inline-block',
                                                                marginRight: '0.25rem',
                                                                padding: '0.1rem 0.4rem',
                                                                borderRadius: '4px',
                                                                background: s.gender === 'male' ? '#dbeafe' : '#fce7f3',
                                                                color: s.gender === 'male' ? '#1e40af' : '#9d174d',
                                                                fontSize: '0.85rem'
                                                            }}>
                                                                {s.seat}({s.gender === 'male' ? 'M' : 'F'})
                                                            </span>
                                                        ))
                                                    ) : (
                                                        order.seats ? order.seats.join(', ') : '-'
                                                    )}
                                                </td>
                                                <td style={{ padding: '1rem', fontWeight: 'bold' }}>Rs. {order.totalAmount}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '999px',
                                                        fontSize: '0.85rem',
                                                        background: order.status === 'confirmed' ? '#dcfce7' : '#fef9c3',
                                                        color: order.status === 'confirmed' ? '#166534' : '#854d0e'
                                                    }}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className={styles.content}>
                        <h2 className="subheading">Registered Users</h2>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #e2e8f0', color: '#64748b' }}>
                                        <th style={{ padding: '1rem' }}>Email</th>
                                        <th style={{ padding: '1rem' }}>Role</th>
                                        <th style={{ padding: '1rem' }}>Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Mock Users for Demo as we don't have full auth registration yet */}
                                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                                        <td style={{ padding: '1rem' }}>admin@example.com</td>
                                        <td style={{ padding: '1rem' }}><span style={{ background: '#e0e7ff', color: '#3730a3', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem' }}>Admin</span></td>
                                        <td style={{ padding: '1rem' }}>2023-10-01</td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                                        <td style={{ padding: '1rem' }}>user@example.com</td>
                                        <td style={{ padding: '1rem' }}><span style={{ background: '#f1f5f9', color: '#475569', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem' }}>User</span></td>
                                        <td style={{ padding: '1rem' }}>2023-11-15</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
}
