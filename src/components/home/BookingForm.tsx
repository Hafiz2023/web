/**
 * BookingForm Component
 * 
 * This component renders the search form for booking bus tickets.
 * It allows users to select origin, destination, and travel date.
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BookingForm() {
    const router = useRouter();
    const [search, setSearch] = useState({ from: '', to: '', date: '' });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (search.from) params.append('from', search.from);
        if (search.to) params.append('to', search.to);
        if (search.date) params.append('date', search.date);
        router.push(`/schedule?${params.toString()}`);
    };

    const cities = [
        "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Gujranwala",
        "Sialkot", "Sargodha", "Bahawalpur", "Gujrat", "Sahiwal", "Okara",
        "Rahim Yar Khan", "Dera Ghazi Khan", "Muzaffargarh", "Sadiqabad",
        "Jhelum", "Sheikhupura", "Karachi", "Peshawar", "Quetta"
    ];

    return (
        <div className="card" style={{ maxWidth: '1000px', margin: '-4rem auto 0', position: 'relative', zIndex: 10, borderTop: '4px solid var(--secondary)' }}>
            <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>From</label>
                    <select
                        className="input"
                        style={{ marginBottom: 0 }}
                        value={search.from}
                        onChange={(e) => setSearch({ ...search, from: e.target.value })}
                    >
                        <option value="">Select City</option>
                        {cities.map(city => <option key={city} value={city}>{city}</option>)}
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>To</label>
                    <select
                        className="input"
                        style={{ marginBottom: 0 }}
                        value={search.to}
                        onChange={(e) => setSearch({ ...search, to: e.target.value })}
                    >
                        <option value="">Select City</option>
                        {cities.map(city => <option key={city} value={city}>{city}</option>)}
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#475569' }}>Date</label>
                    <input
                        type="date"
                        className="input"
                        style={{ marginBottom: 0 }}
                        value={search.date}
                        onChange={(e) => setSearch({ ...search, date: e.target.value })}
                    />
                </div>
                <button type="submit" className="btn btn-secondary" style={{ height: '46px' }}>
                    Search Buses
                </button>
            </form>
        </div>
    );
}
