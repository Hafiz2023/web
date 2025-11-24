/**
 * Booking Page
 * 
 * This page handles the seat selection and passenger details for booking a specific bus.
 * It visualizes the bus layout, manages seat selection state, and collects passenger information.
 */
'use client';

import { useState, useEffect, use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function BookSeat({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const searchParams = useSearchParams();

    const [bus, setBus] = useState<any>(null);
    const [selectedSeats, setSelectedSeats] = useState<{ seat: number, gender: 'male' | 'female' }[]>([]);
    const [bookedSeats, setBookedSeats] = useState<number[]>([]); // Mock booked seats
    const [gender, setGender] = useState<'male' | 'female'>('male');
    const [formData, setFormData] = useState({
        name: '',
        cnic: '',
        email: '',
        mobile: '',
        city: '',
        travelDate: '',
        travelTime: ''
    });

    useEffect(() => {
        if (id) {
            if (id.startsWith('mock-id')) {
                // Handle Mock Bus
                const from = searchParams.get('from') || 'Lahore';
                const to = searchParams.get('to') || 'Islamabad';
                const time = searchParams.get('time') || '09:00 AM';

                setBus({
                    _id: id,
                    company: 'Daewoo Express',
                    name: 'Luxury',
                    from,
                    to,
                    price: 2500,
                    seats: 40,
                    departureTime: time
                });
                setFormData(prev => ({ ...prev, travelTime: time }));
                setBookedSeats([2, 5, 8, 12]);
            } else {
                // Fetch Real Bus
                fetch('/api/buses')
                    .then(res => res.json())
                    .then(data => {
                        if (data.success) {
                            const found = data.data.find((b: any) => b._id === id);
                            setBus(found);
                            setBookedSeats([2, 5, 8, 12]);
                        }
                    });
            }
        }
    }, [id, searchParams]);

    const toggleSeat = (seatNum: number) => {
        if (bookedSeats.includes(seatNum)) return;

        const existingIndex = selectedSeats.findIndex(s => s.seat === seatNum);

        if (existingIndex !== -1) {
            // If already selected, remove it
            const newSeats = [...selectedSeats];
            newSeats.splice(existingIndex, 1);
            setSelectedSeats(newSeats);
        } else {
            // Add with current gender
            setSelectedSeats([...selectedSeats, { seat: seatNum, gender }]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!bus) return;
        if (selectedSeats.length === 0) {
            alert('Please select at least one seat.');
            return;
        }

        const orderData = {
            ...formData,
            busId: bus._id,
            from: bus.from,
            to: bus.to,
            seats: selectedSeats.map(s => s.seat),
            seatDetails: selectedSeats, // Send detailed info
            totalAmount: bus.price * selectedSeats.length,
            user: formData.email,
        };

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            if (res.ok) {
                const data = await res.json();
                router.push(`/payment/${data.data._id}`);
            } else {
                alert('Booking Failed');
            }
        } catch (e) {
            alert('Error booking');
        }
    };

    if (!bus) return <div style={{ padding: '2rem' }}>Loading...</div>;

    // Generate time slots (1 hour intervals)
    const timeSlots = [];
    let startHour = 6; // 6 AM
    for (let i = 0; i < 16; i++) {
        const hour = startHour + i;
        const time = `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`;
        timeSlots.push(time);
    }

    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <div className="card" style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <h1 className="heading" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Select Seats & Details</h1>
                    <p style={{ marginBottom: '2rem', color: '#64748b' }}>
                        Booking: <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{bus.company}</span> ({bus.from} to {bus.to})
                    </p>

                    <div className="grid-responsive" style={{ display: 'grid', gap: '2rem' }}>
                        {/* Seat Selection */}
                        <div>
                            <h3 style={{ marginBottom: '1rem' }}>Select Seats</h3>

                            <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    <input type="radio" name="gender" value="male" checked={gender === 'male'} onChange={() => setGender('male')} />
                                    Male
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    <input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={() => setGender('female')} />
                                    Female
                                </label>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', maxWidth: '300px' }}>
                                {Array.from({ length: bus.seats || 40 }).map((_, i) => {
                                    const seatNum = i + 1;
                                    const isBooked = bookedSeats.includes(seatNum);
                                    const selectedSeat = selectedSeats.find(s => s.seat === seatNum);
                                    const isSelected = !!selectedSeat;

                                    // Determine color
                                    let bg = 'white';
                                    let color = 'var(--foreground)';

                                    if (isBooked) {
                                        bg = '#cbd5e1';
                                        color = '#94a3b8';
                                    } else if (isSelected) {
                                        bg = selectedSeat.gender === 'male' ? '#3b82f6' : '#ec4899'; // Blue for Male, Pink for Female
                                        color = 'white';
                                    }

                                    return (
                                        <button
                                            key={seatNum}
                                            type="button"
                                            disabled={isBooked}
                                            onClick={() => toggleSeat(seatNum)}
                                            style={{
                                                padding: '0.5rem',
                                                borderRadius: '0.25rem',
                                                border: '1px solid #cbd5e1',
                                                background: bg,
                                                color: color,
                                                cursor: isBooked ? 'not-allowed' : 'pointer',
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            {seatNum}
                                        </button>
                                    );
                                })}
                            </div>
                            <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                    <span style={{ width: '12px', height: '12px', background: '#3b82f6', borderRadius: '2px' }}></span> Male Selected
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                    <span style={{ width: '12px', height: '12px', background: '#ec4899', borderRadius: '2px' }}></span> Female Selected
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: '12px', height: '12px', background: '#cbd5e1', borderRadius: '2px' }}></span> Booked
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Full Name</label>
                                <input required className="input" placeholder="Enter your name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>CNIC / ID Number</label>
                                <input required className="input" placeholder="35202-1234567-1" value={formData.cnic} onChange={e => setFormData({ ...formData, cnic: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Mobile</label>
                                <input required className="input" placeholder="0300-1234567" value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>City</label>
                                <input required className="input" placeholder="Your City" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Email</label>
                                <input required type="email" className="input" placeholder="name@example.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Travel Date</label>
                                <input required type="date" className="input" value={formData.travelDate} onChange={e => setFormData({ ...formData, travelDate: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Time Slot</label>
                                <select required className="input" value={formData.travelTime} onChange={e => setFormData({ ...formData, travelTime: e.target.value })}>
                                    <option value="">Select Time</option>
                                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>

                            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginTop: '1rem' }}>
                                <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
                                    Selected Seats: {selectedSeats.map(s => `${s.seat}(${s.gender === 'male' ? 'M' : 'F'})`).join(', ')}
                                </p>
                                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>Total: Rs. {bus.price * selectedSeats.length}</p>
                                <button type="submit" className="btn btn-secondary" style={{ width: '100%', marginTop: '1rem' }}>
                                    Proceed to Payment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
