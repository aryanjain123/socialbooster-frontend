'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Campaign, campaignApi } from '@/lib/api';
import CampaignCard from '@/components/CampaignCard';
import { Search, Filter, X, ArrowRight } from 'lucide-react';

const platforms = ['All', 'Instagram', 'Facebook', 'Twitter', 'LinkedIn', 'TikTok'];
const statuses = ['All', 'Draft', 'Active', 'Paused', 'Completed'];

export default function CampaignsPage() {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [platformFilter, setPlatformFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const data = await campaignApi.getAll();
            setCampaigns(data);
        } catch (error) {
            console.error('Failed to fetch campaigns:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredCampaigns = campaigns.filter((campaign) => {
        const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPlatform = platformFilter === 'All' || campaign.platform === platformFilter;
        const matchesStatus = statusFilter === 'All' || campaign.status === statusFilter;
        return matchesSearch && matchesPlatform && matchesStatus;
    });

    const activeFilters = (platformFilter !== 'All' ? 1 : 0) + (statusFilter !== 'All' ? 1 : 0);

    if (loading) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="spinner" />
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <header style={{ marginBottom: '48px' }}>
                <p className="text-label" style={{ marginBottom: '16px' }}>Library</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <h1 className="text-headline">
                        ALL<br />
                        <span className="accent-text">CAMPAIGNS</span>
                    </h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span className="text-mono" style={{ color: '#525252' }}>{campaigns.length} total</span>
                        <Link href="/campaigns/new" className="btn btn-primary">
                            Create New
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </header>

            {/* Divider */}
            <div className="divider" style={{ marginBottom: '32px' }} />

            {/* Search & Filters */}
            <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                    {/* Search */}
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#525252' }} />
                        <input
                            type="text"
                            placeholder="Search campaigns..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input"
                            style={{ paddingLeft: '44px' }}
                        />
                    </div>

                    {/* Filter toggle */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ position: 'relative' }}
                    >
                        <Filter size={14} />
                        Filters
                        {activeFilters > 0 && (
                            <span style={{
                                position: 'absolute', top: '-4px', right: '-4px',
                                width: '16px', height: '16px',
                                background: '#BFFF00', color: '#0A0A0A',
                                fontSize: '10px', fontWeight: 'bold',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {activeFilters}
                            </span>
                        )}
                    </button>
                </div>

                {/* Filter panel */}
                {showFilters && (
                    <div className="card" style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
                        <div>
                            <p className="label" style={{ marginBottom: '12px' }}>Platform</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {platforms.map((p) => (
                                    <button
                                        key={p}
                                        onClick={() => setPlatformFilter(p)}
                                        style={{
                                            padding: '8px 16px',
                                            fontSize: '11px',
                                            fontFamily: 'var(--font-mono)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            border: '1px solid',
                                            cursor: 'pointer',
                                            transition: 'all 0.15s ease',
                                            background: platformFilter === p ? '#BFFF00' : 'transparent',
                                            color: platformFilter === p ? '#0A0A0A' : '#A3A3A3',
                                            borderColor: platformFilter === p ? '#BFFF00' : '#2D2D2D',
                                        }}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="label" style={{ marginBottom: '12px' }}>Status</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {statuses.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setStatusFilter(s)}
                                        style={{
                                            padding: '8px 16px',
                                            fontSize: '11px',
                                            fontFamily: 'var(--font-mono)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            border: '1px solid',
                                            cursor: 'pointer',
                                            transition: 'all 0.15s ease',
                                            background: statusFilter === s ? '#BFFF00' : 'transparent',
                                            color: statusFilter === s ? '#0A0A0A' : '#A3A3A3',
                                            borderColor: statusFilter === s ? '#BFFF00' : '#2D2D2D',
                                        }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {activeFilters > 0 && (
                            <button
                                onClick={() => {
                                    setPlatformFilter('All');
                                    setStatusFilter('All');
                                }}
                                className="btn btn-ghost"
                                style={{ alignSelf: 'flex-end' }}
                            >
                                <X size={14} />
                                Clear
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Campaign Grid */}
            {filteredCampaigns.length === 0 ? (
                <div style={{ border: '1px solid #2D2D2D', padding: '64px', textAlign: 'center' }}>
                    {campaigns.length === 0 ? (
                        <>
                            <p className="text-title" style={{ marginBottom: '12px' }}>No campaigns yet</p>
                            <p className="text-body" style={{ marginBottom: '24px' }}>Create your first campaign to get started</p>
                            <Link href="/campaigns/new" className="btn btn-primary">
                                Create Campaign
                            </Link>
                        </>
                    ) : (
                        <>
                            <p className="text-title" style={{ marginBottom: '8px' }}>No matches</p>
                            <p className="text-body">Try adjusting your search or filters</p>
                        </>
                    )}
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                    {filteredCampaigns.map((campaign) => (
                        <CampaignCard key={campaign.id} campaign={campaign} onDelete={fetchCampaigns} />
                    ))}
                </div>
            )}
        </div>
    );
}
