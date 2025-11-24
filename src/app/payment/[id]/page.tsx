/**
 * Payment Page
 * 
 * This page handles the payment processing for a booking.
 * It displays order details, allows users to select a payment method (Card, JazzCash, EasyPaisa),
 * and generates a ticket upon successful payment.
 */
'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import jsPDF from 'jspdf';

export default function Payment({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const [order, setOrder] = useState<any>(null);
    const [paymentMethod, setPaymentMethod] = useState('easypaisa');
    const [paymentDetails, setPaymentDetails] = useState('');

    useEffect(() => {
        if (id) {
            fetch('/api/orders')
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        const found = data.data.find((o: any) => o._id === id);
                        setOrder(found);
                    }
                });
        }
    }, [id]);

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        alert('Payment Submitted! Generating Ticket...');
        generatePDF();
        router.push('/contact');
    };

    const generatePDF = () => {
        if (!order) return;
        const doc = new jsPDF();

        // Background Watermark
        doc.setTextColor(240, 240, 240);
        doc.setFontSize(60);
        doc.text('DAEWOO', 40, 150, { angle: 45 });

        // Header
        doc.setFillColor(30, 58, 138); // Primary Blue
        doc.rect(0, 0, 210, 40, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(24);
        doc.text('Daewoo Express', 20, 20);
        doc.setFontSize(12);
        doc.text('Travel with Confidence', 20, 30);

        // Logo Placeholder (Circle)
        doc.setFillColor(255, 215, 0); // Gold
        doc.circle(180, 20, 15, 'F');
        doc.setTextColor(30, 58, 138);
        doc.setFontSize(10);
        doc.text('LOGO', 173, 22);

        // Personal Info
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(16);
        doc.text('Passenger Details', 20, 60);

        doc.setFontSize(12);
        doc.setTextColor(80, 80, 80);
        doc.text(`Name: ${order.name}`, 20, 75);
        doc.text(`CNIC: ${order.cnic || 'N/A'}`, 120, 75);
        doc.text(`Mobile: ${order.mobile}`, 20, 85);
        doc.text(`Email: ${order.email}`, 120, 85);

        // Separator
        doc.setDrawColor(200, 200, 200);
        doc.line(20, 95, 190, 95);

        // Booking Details
        doc.setTextColor(0, 0, 0);
        doc.text(`Total Amount: Rs. ${order.totalAmount}`, 30, 165);
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Payment Method: ${paymentMethod} | Status: Paid`, 30, 175);

        // Footer - Company Details
        doc.setFillColor(30, 58, 138);
        doc.rect(0, 260, 210, 40, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(10);
        doc.text('Daewoo Express Head Office', 20, 275);
        doc.text('231-A, Ferozepur Road, Kalma Chowk, Lahore, Pakistan.', 20, 280);
        doc.text('UAN: 111-007-008 | Email: info@daewoo.com.pk', 20, 285);

        doc.save(`ticket-${order._id}.pdf`);
    };

    if (!order) return <div style={{ padding: '2rem' }}>Loading Order...</div>;

    return (
        <main style={{ background: '#f8fafc', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <h1 className="heading" style={{ fontSize: '1.8rem', textAlign: 'center' }}>Payment</h1>
                    <div style={{ background: '#f1f5f9', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem' }}>
                        <p><strong>Amount to Pay:</strong> <span style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 'bold' }}>Rs. {order.totalAmount}</span></p>
                        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Order ID: {order._id}</p>
                    </div>

                    <form onSubmit={handlePayment}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Select Payment Method</label>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <label style={{ flex: 1, cursor: 'pointer', border: paymentMethod === 'easypaisa' ? '2px solid var(--primary)' : '1px solid #cbd5e1', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                                    <input type="radio" name="method" value="easypaisa" checked={paymentMethod === 'easypaisa'} onChange={e => setPaymentMethod(e.target.value)} style={{ display: 'none' }} />
                                    EasyPaisa
                                </label>
                                <label style={{ flex: 1, cursor: 'pointer', border: paymentMethod === 'jazzcash' ? '2px solid var(--primary)' : '1px solid #cbd5e1', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                                    <input type="radio" name="method" value="jazzcash" checked={paymentMethod === 'jazzcash'} onChange={e => setPaymentMethod(e.target.value)} style={{ display: 'none' }} />
                                    JazzCash
                                </label>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Transaction ID / Mobile Number</label>
                            <input required className="input" placeholder="Enter Transaction ID" value={paymentDetails} onChange={e => setPaymentDetails(e.target.value)} />
                            <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>
                                Please send amount to <strong>0300-1234567</strong> and enter the Trx ID here.
                            </p>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            Confirm Payment & Download Ticket
                        </button>
                    </form>
                </div>
            </div>
            <Footer />
        </main>
    );
}
