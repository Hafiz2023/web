/**
 * ServiceCard Component
 * 
 * This component displays a summary card for a specific service.
 * It includes an icon, title, description, and a link to the detailed service page.
 */
'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
    title: string;
    icon: React.ReactNode;
    description: string;
    href: string;
}

export default function ServiceCard({ title, icon, description, href }: ServiceCardProps) {
    return (
        <Link href={href} style={{ textDecoration: 'none' }}>
            <motion.div
                className="card"
                whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                    textAlign: 'center',
                    cursor: 'pointer',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '2rem',
                    background: 'white',
                    borderRadius: '1rem',
                    border: '1px solid #e2e8f0',
                }}
            >
                <div>
                    <div style={{
                        fontSize: '3rem',
                        marginBottom: '1.5rem',
                        color: 'var(--primary)',
                        background: '#eff6ff',
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem auto'
                    }}>
                        {icon}
                    </div>
                    <h3 style={{ marginBottom: '1rem', color: '#1e293b', fontSize: '1.5rem', fontWeight: 'bold' }}>{title}</h3>
                    <p style={{ color: '#64748b', lineHeight: '1.6' }}>{description}</p>
                </div>
                <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: '600' }}>
                    Learn More <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                </div>
            </motion.div>
        </Link>
    );
}
