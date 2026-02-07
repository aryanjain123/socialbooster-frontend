'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Application error:', error);
    }, [error]);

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
                {/* Error Icon */}
                <div style={{
                    width: '72px',
                    height: '72px',
                    margin: '0 auto 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)'
                }}>
                    <AlertTriangle size={32} style={{ color: '#F87171' }} />
                </div>

                {/* Error Title */}
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    color: '#FAFAFA',
                    marginBottom: '12px'
                }}>
                    Something went wrong
                </h1>

                {/* Error Description */}
                <p style={{
                    fontSize: '14px',
                    color: '#A3A3A3',
                    marginBottom: '8px',
                    lineHeight: 1.6
                }}>
                    We encountered an unexpected error. Please try again or return to the dashboard.
                </p>

                {/* Error Details (only in development) */}
                {process.env.NODE_ENV === 'development' && error.message && (
                    <div style={{
                        marginTop: '16px',
                        padding: '12px',
                        background: '#1A1A1A',
                        border: '1px solid #2D2D2D',
                        textAlign: 'left',
                        fontSize: '12px',
                        fontFamily: 'monospace',
                        color: '#F87171',
                        wordBreak: 'break-word'
                    }}>
                        {error.message}
                    </div>
                )}

                {/* Actions */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    marginTop: '32px'
                }}>
                    <button
                        onClick={reset}
                        className="btn btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        <RefreshCw size={14} />
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="btn btn-secondary"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        <Home size={14} />
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
