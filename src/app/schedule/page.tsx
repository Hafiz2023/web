/**
 * Schedule Page
 * 
 * This page displays the bus schedule based on search criteria.
 * It lists available buses, their timings, prices, and allows users to proceed to booking.
 */
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

function ScheduleContent() {
    const searchParams = useSearchParams();
    const fromCity = searchParams.get('from');
    const toCity = searchParams.get('to');

    const [buses, setBuses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        fetch('/api/buses')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    let filtered = data.data;
                    if (fromCity) {
                        filtered = filtered.filter((b: any) => b.from.toLowerCase() === fromCity.toLowerCase());
                    }
                    if (toCity) {
                        filtered = filtered.filter((b: any) => b.to.toLowerCase() === toCity.toLowerCase());
                    }
                    setBuses(filtered);
                }
                setLoading(false);
            });
    }, [fromCity, toCity]);

    // Mock Data Logic
    const showMock = buses.length === 0;
    // Ensure consistent rendering between server and client
    const displayFrom = mounted && fromCity ? fromCity : 'Lahore';
    const displayTo = mounted && toCity ? toCity : 'Islamabad';

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <h1 className="heading" style={{ textAlign: 'center' }}>
                Bus Schedule
                {fromCity && toCity && <span style={{ display: 'block', fontSize: '1.2rem', color: '#64748b', marginTop: '0.5rem' }}>{fromCity} to {toCity}</span>}
            </h1>

            <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
                {showMock ? (
                    <div style={{ textAlign: 'center' }}>
                        {loading ? <p>Loading schedule...</p> : (
                            <>
                                <p style={{ marginBottom: '2rem', color: '#64748b' }}>
                                    {mounted && fromCity && toCity ? `No direct buses found for this route. Showing available timings:` : `Generating schedule for popular routes...`}
                                </p>
                                {/* Mock Hourly Schedule Display */}
                                {['06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'].map((time, i) => (
                                    <div key={i} className="card" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                                        <div style={{ flex: 1, textAlign: 'left' }}>
                                            <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Daewoo Express</h3>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#475569' }}>
                                                <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{time}</span>
                                                <span>{displayFrom}</span>
                                                <span style={{ color: 'var(--secondary)' }}>➝</span>
                                                <span>{displayTo}</span>
                                            </div>
                                            <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '0.5rem' }}>Luxury | 40 Seats</p>
                                        </div>

                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
                                                Rs. 2500
                                            </div>
                                            <Link href={`/book/mock-id-${i}?from=${displayFrom}&to=${displayTo}&time=${time}`} className="btn btn-primary">
                                                Book Seat
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                ) : (
                    buses.map(bus => (
                        <div key={bus._id} className="card" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{bus.company}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#475569' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{bus.departureTime || '09:00'}</span>
                                    <span>{bus.from}</span>
                                    <span style={{ color: 'var(--secondary)' }}>➝</span>
                                    <span>{bus.to}</span>
                                </div>
                                <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '0.5rem' }}>{bus.name} | {bus.seats} Seats</p>
                            </div>

                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
                                    Rs. {bus.price}
                                </div>
                                <Link href={`/book/${bus._id}`} className="btn btn-primary">
                                    Book Seat
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default function Schedule() {
    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />
            <Suspense fallback={<div className="container" style={{ padding: '2rem' }}>Loading...</div>}>
                <ScheduleContent />
            </Suspense>
            <Footer />
        </main>
    );
}
