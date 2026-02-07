'use client';

import Link from 'next/link';
import { FileQuestion, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div style={{
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 24px'
        }}>
            <div style={{
                maxWidth: '500px',
                width: '100%',
                textAlign: 'center'
            }}>
                {/* 404 Icon */}
                <div style={{
                    width: '72px',
                    height: '72px',
                    margin: '0 auto 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#BFFF00',
                }}>
                    <FileQuestion size={32} style={{ color: '#0A0A0A' }} />
                </div>

                {/* Error Code */}
                <p className="text-mono" style={{
                    color: '#BFFF00',
                    fontSize: '14px',
                    marginBottom: '16px'
                }}>
                    ERROR 404
                </p>

                {/* Title */}
                <h1 style={{
                    fontSize: '2rem',
                    fontWeight: 600,
                    color: '#FAFAFA',
                    marginBottom: '12px'
                }}>
                    Page Not Found
                </h1>

                {/* Description */}
                <p style={{
                    fontSize: '14px',
                    color: '#A3A3A3',
                    marginBottom: '32px',
                    lineHeight: 1.6
                }}>
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>

                {/* Actions */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px'
                }}>
                    <Link
                        href="/"
                        className="btn btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        <Home size={14} />
                        Go to Dashboard
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="btn btn-secondary"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        <ArrowLeft size={14} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}
