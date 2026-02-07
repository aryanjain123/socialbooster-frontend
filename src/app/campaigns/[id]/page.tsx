'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Campaign, campaignApi } from '@/lib/api';
import { ArrowLeft, Edit2, Trash2, DollarSign, Eye, MousePointer, TrendingUp } from 'lucide-react';

const platformColors: Record<string, string> = {
    Instagram: '#E4405F',
    Facebook: '#1877F2',
    Twitter: '#A3A3A3',
    LinkedIn: '#0A66C2',
    TikTok: '#FAFAFA',
};

export default function CampaignDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [campaign, setCampaign] = useState<Campaign | null>(null);
    const [loading, setLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (params.id) {
            fetchCampaign(params.id as string);
        }
    }, [params.id]);

    const fetchCampaign = async (id: string) => {
        try {
            const data = await campaignApi.getById(id);
            setCampaign(data);
        } catch (error) {
            console.error('Failed to fetch campaign:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!campaign) return;
        if (confirm('Delete this campaign? This cannot be undone.')) {
            setIsDeleting(true);
            try {
                await campaignApi.delete(campaign.id);
                router.push('/campaigns');
            } catch (error) {
                console.error('Delete failed:', error);
                setIsDeleting(false);
            }
        }
    };

    const formatDate = (dateStr: string | null) => {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="spinner" />
            </div>
        );
    }

    if (!campaign) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <p className="text-title" style={{ marginBottom: '16px' }}>Campaign not found</p>
                    <Link href="/campaigns" className="btn btn-primary">
                        Back to Campaigns
                    </Link>
                </div>
            </div>
        );
    }

    const platformColor = platformColors[campaign.platform] || '#BFFF00';

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            {/* Header */}
            <header style={{ marginBottom: '48px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                    <Link
                        href="/campaigns"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#525252', textDecoration: 'none' }}
                    >
                        <ArrowLeft size={16} />
                        <span className="text-label">Back</span>
                    </Link>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Link href={`/campaigns/${campaign.id}/edit`} className="btn btn-secondary">
                            <Edit2 size={14} />
                            Edit
                        </Link>
                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="btn btn-ghost"
                            style={{ color: '#F87171' }}
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px' }}>
                    {/* Platform indicator */}
                    <div
                        style={{
                            width: '72px', height: '72px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '24px', fontWeight: 'bold',
                            backgroundColor: platformColor,
                            color: campaign.platform === 'TikTok' ? '#000' : '#fff'
                        }}
                    >
                        {campaign.platform.charAt(0)}
                    </div>

                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                            <span className={`badge badge-${campaign.status.toLowerCase()}`}>
                                {campaign.status}
                            </span>
                            <span className="text-mono" style={{ color: '#525252' }}>{campaign.platform}</span>
                        </div>
                        <h1 className="text-headline">{campaign.name}</h1>
                    </div>
                </div>
            </header>

            {/* Divider */}
            <div className="divider" style={{ marginBottom: '48px' }} />

            {/* Stats Grid */}
            <section style={{ marginBottom: '48px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                    {[
                        { label: 'Budget', value: `$${campaign.budget.toLocaleString()}`, icon: DollarSign },
                        { label: 'Impressions', value: campaign.impressions.toLocaleString(), icon: Eye },
                        { label: 'Clicks', value: campaign.clicks.toLocaleString(), icon: MousePointer },
                        { label: 'Engagement', value: `${campaign.engagement_rate}%`, icon: TrendingUp, accent: true },
                    ].map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div key={stat.label} className="card">
                                <Icon size={16} style={{ color: '#525252', marginBottom: '12px' }} />
                                <p className={`stat-value`} style={{ fontSize: '1.5rem', color: stat.accent ? '#BFFF00' : '#FAFAFA' }}>
                                    {stat.value}
                                </p>
                                <p className="stat-label">{stat.label}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Details */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {/* Description */}
                <div className="card">
                    <h2 className="text-title" style={{ marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #2D2D2D' }}>Description</h2>
                    <p className="text-body">
                        {campaign.description || 'No description provided.'}
                    </p>
                </div>

                {/* Schedule */}
                <div className="card">
                    <h2 className="text-title" style={{ marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #2D2D2D' }}>Schedule</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span className="text-label">Start Date</span>
                            <span className="text-mono">{formatDate(campaign.start_date)}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span className="text-label">End Date</span>
                            <span className="text-mono">{formatDate(campaign.end_date)}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span className="text-label">Created</span>
                            <span className="text-mono">{formatDate(campaign.created_at)}</span>
                        </div>
                    </div>
                </div>

                {/* Target Audience */}
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <h2 className="text-title" style={{ marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #2D2D2D' }}>Target Audience</h2>
                    <p className="text-body">
                        {campaign.target_audience || 'No target audience specified.'}
                    </p>
                </div>
            </div>
        </div>
    );
}
