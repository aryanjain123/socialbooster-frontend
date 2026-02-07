'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Campaign, CampaignCreate, CampaignUpdate, campaignApi } from '@/lib/api';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

interface CampaignFormProps {
    campaign?: Campaign;
    isEditing?: boolean;
}

const platforms = ['Instagram', 'Facebook', 'Twitter', 'LinkedIn', 'TikTok'] as const;
const statuses = ['Draft', 'Active', 'Paused', 'Completed'] as const;

export default function CampaignForm({ campaign, isEditing }: CampaignFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: campaign?.name || '',
        description: campaign?.description || '',
        platform: campaign?.platform || 'Instagram',
        status: campaign?.status || 'Draft',
        budget: campaign?.budget || 0,
        target_audience: campaign?.target_audience || '',
        start_date: campaign?.start_date || '',
        end_date: campaign?.end_date || '',
        engagement_rate: campaign?.engagement_rate || 0,
        impressions: campaign?.impressions || 0,
        clicks: campaign?.clicks || 0,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const payload = {
                ...formData,
                platform: formData.platform as Campaign['platform'],
                status: formData.status as Campaign['status'],
            };

            if (isEditing && campaign) {
                await campaignApi.update(campaign.id, payload as CampaignUpdate);
                router.push(`/campaigns/${campaign.id}`);
            } else {
                const newCampaign = await campaignApi.create(payload as CampaignCreate);
                router.push(`/campaigns/${newCampaign.id}`);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* Header */}
            <header style={{ marginBottom: '48px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <Link
                        href={isEditing && campaign ? `/campaigns/${campaign.id}` : '/campaigns'}
                        style={{ padding: '12px', color: '#525252', border: '1px solid #2D2D2D', display: 'flex' }}
                    >
                        <ArrowLeft size={16} />
                    </Link>
                    <p className="text-label">{isEditing ? 'Edit Campaign' : 'New Campaign'}</p>
                </div>
                <h1 className="text-headline">
                    {isEditing ? 'EDIT' : 'CREATE'}<br />
                    <span className="accent-text">CAMPAIGN</span>
                </h1>
            </header>

            {error && (
                <div style={{ border: '1px solid #EF4444', background: 'rgba(239, 68, 68, 0.1)', padding: '16px', marginBottom: '32px' }}>
                    <p style={{ color: '#F87171', fontSize: '14px' }}>{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                {/* Section 1: Basic Info */}
                <section style={{ marginBottom: '48px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', paddingBottom: '12px', borderBottom: '1px solid #2D2D2D' }}>
                        <span className="text-mono" style={{ color: '#BFFF00' }}>01</span>
                        <h2 className="text-title">Basic Information</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <label className="label">Campaign Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Enter campaign name"
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Brief description of the campaign"
                                rows={4}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Target Audience</label>
                            <input
                                type="text"
                                name="target_audience"
                                value={formData.target_audience}
                                onChange={handleChange}
                                placeholder="e.g., 18-34 year olds interested in tech"
                                className="input"
                            />
                        </div>
                    </div>
                </section>

                {/* Section 2: Platform & Status */}
                <section style={{ marginBottom: '48px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', paddingBottom: '12px', borderBottom: '1px solid #2D2D2D' }}>
                        <span className="text-mono" style={{ color: '#BFFF00' }}>02</span>
                        <h2 className="text-title">Platform & Status</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
                        <div>
                            <label className="label" style={{ marginBottom: '16px', display: 'block' }}>Platform *</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {platforms.map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, platform: p }))}
                                        style={{
                                            padding: '10px 16px',
                                            fontSize: '11px',
                                            fontFamily: 'var(--font-mono)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            border: '1px solid',
                                            cursor: 'pointer',
                                            background: formData.platform === p ? '#BFFF00' : 'transparent',
                                            color: formData.platform === p ? '#0A0A0A' : '#A3A3A3',
                                            borderColor: formData.platform === p ? '#BFFF00' : '#2D2D2D',
                                        }}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="label" style={{ marginBottom: '16px', display: 'block' }}>Status</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {statuses.map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, status: s }))}
                                        style={{
                                            padding: '10px 16px',
                                            fontSize: '11px',
                                            fontFamily: 'var(--font-mono)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            border: '1px solid',
                                            cursor: 'pointer',
                                            background: formData.status === s ? '#BFFF00' : 'transparent',
                                            color: formData.status === s ? '#0A0A0A' : '#A3A3A3',
                                            borderColor: formData.status === s ? '#BFFF00' : '#2D2D2D',
                                        }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 3: Budget & Schedule */}
                <section style={{ marginBottom: '48px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', paddingBottom: '12px', borderBottom: '1px solid #2D2D2D' }}>
                        <span className="text-mono" style={{ color: '#BFFF00' }}>03</span>
                        <h2 className="text-title">Budget & Schedule</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                        <div>
                            <label className="label">Budget (USD)</label>
                            <input
                                type="number"
                                name="budget"
                                value={formData.budget}
                                onChange={handleChange}
                                min={0}
                                step={100}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Start Date</label>
                            <input
                                type="date"
                                name="start_date"
                                value={formData.start_date}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">End Date</label>
                            <input
                                type="date"
                                name="end_date"
                                value={formData.end_date}
                                onChange={handleChange}
                                className="input"
                            />
                        </div>
                    </div>
                </section>

                {/* Section 4: Metrics */}
                <section style={{ marginBottom: '48px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', paddingBottom: '12px', borderBottom: '1px solid #2D2D2D' }}>
                        <span className="text-mono" style={{ color: '#BFFF00' }}>04</span>
                        <h2 className="text-title">Performance Metrics</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                        <div>
                            <label className="label">Impressions</label>
                            <input
                                type="number"
                                name="impressions"
                                value={formData.impressions}
                                onChange={handleChange}
                                min={0}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Clicks</label>
                            <input
                                type="number"
                                name="clicks"
                                value={formData.clicks}
                                onChange={handleChange}
                                min={0}
                                className="input"
                            />
                        </div>

                        <div>
                            <label className="label">Engagement Rate (%)</label>
                            <input
                                type="number"
                                name="engagement_rate"
                                value={formData.engagement_rate}
                                onChange={handleChange}
                                min={0}
                                max={100}
                                step={0.1}
                                className="input"
                            />
                        </div>
                    </div>
                </section>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '32px', borderTop: '1px solid #2D2D2D' }}>
                    <Link
                        href={isEditing && campaign ? `/campaigns/${campaign.id}` : '/campaigns'}
                        className="btn btn-ghost"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={loading || !formData.name}
                        className="btn btn-primary"
                    >
                        {loading ? (
                            <Loader2 size={14} className="animate-spin" />
                        ) : (
                            <Save size={14} />
                        )}
                        {isEditing ? 'Save Changes' : 'Create Campaign'}
                    </button>
                </div>
            </form>
        </div>
    );
}
