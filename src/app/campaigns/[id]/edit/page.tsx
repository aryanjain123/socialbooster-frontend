'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Campaign, campaignApi } from '@/lib/api';
import CampaignForm from '@/components/CampaignForm';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';

export default function EditCampaignPage() {
    const params = useParams();
    const [campaign, setCampaign] = useState<Campaign | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (params.id) {
            fetchCampaign(params.id as string);
        }
    }, [params.id]);

    const fetchCampaign = async (id: string) => {
        try {
            const data = await campaignApi.getById(id);
            setCampaign(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load campaign');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-2 border-[var(--color-coral)] border-t-transparent animate-spin" />
                    <p className="text-[var(--color-text-muted)] text-sm">Loading campaign...</p>
                </div>
            </div>
        );
    }

    if (error || !campaign) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="glass-panel-elevated p-8 text-center max-w-md">
                    <p className="text-red-400 mb-4">{error || 'Campaign not found'}</p>
                    <Link href="/campaigns" className="btn-primary">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Campaigns
                    </Link>
                </div>
            </div>
        );
    }

    return <CampaignForm campaign={campaign} isEditing />;
}
