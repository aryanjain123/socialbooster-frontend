'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
    { href: '/', label: 'Dashboard' },
    { href: '/campaigns', label: 'Campaigns' },
    { href: '/campaigns/new', label: 'New' },
    { href: '/content-ideas', label: 'Ideas' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--black)] border-b border-[var(--mid-gray)]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[var(--accent)] flex items-center justify-center">
                            <span className="text-[var(--black)] font-bold text-sm">CT</span>
                        </div>
                        <div className="hidden sm:block">
                            <span className="text-label text-[var(--off-white)]">Campaign</span>
                            <span className="text-label text-[var(--accent)] ml-1">Tracker</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href ||
                                (item.href !== '/' && pathname.startsWith(item.href));

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* CTA */}
                    <Link href="/campaigns/new" className="hidden md:flex btn btn-primary">
                        Create Campaign
                    </Link>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 text-[var(--light-gray)]"
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {mobileOpen && (
                    <div className="md:hidden py-4 border-t border-[var(--mid-gray)]">
                        <div className="flex flex-col gap-2">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
