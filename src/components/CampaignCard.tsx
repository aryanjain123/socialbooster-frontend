'use client';

import { Campaign, campaignApi } from '@/lib/api';
import Link from 'next/link';
import { MoreHorizontal, Edit2, Trash2, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface CampaignCardProps {
    campaign: Campaign;
    onDelete?: () => void;
}

const platformColors: Record<string, string> = {
    Instagram: '#E4405F',
    Facebook: '#1877F2',
    Twitter: '#A3A3A3',
    LinkedIn: '#0A66C2',
    TikTok: '#FAFAFA',
};

export default function CampaignCard({ campaign, onDelete }: CampaignCardProps) {
    const router = useRouter();
    const [showMenu, setShowMenu] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (confirm('Delete this campaign?')) {
            setIsDeleting(true);
            try {
                await campaignApi.delete(campaign.id);
                onDelete?.();
            } catch (error) {
                console.error('Delete failed:', error);
                setIsDeleting(false);
            }
        }
        setShowMenu(false);
    };

    const platformColor = platformColors[campaign.platform] || '#BFFF00';

    return (
        <div className="card hover-border group relative">
            {/* Platform indicator bar */}
            <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: platformColor }}
            />

            {/* Header */}
            <div className="flex items-start justify-between mb-4 pt-2">
                <div className="flex-1 min-w-0">
                    <span className={`badge badge-${campaign.status.toLowerCase()} mb-2`}>
                        {campaign.status}
                    </span>
                    <h3 className="text-title line-clamp-1 group-hover:text-[#BFFF00] transition-colors">
                        {campaign.name}
                    </h3>
                </div>

                {/* Menu */}
                <div className="relative">
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="p-2 text-gray-500 hover:text-white"
                    >
                        <MoreHorizontal size={16} />
                    </button>

                    {showMenu && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setShowMenu(false)}
                            />
                            <div className="absolute right-0 top-full mt-1 z-20 bg-[#1F1F1F] border border-[#2D2D2D] min-w-[140px]">
                                <button
                                    onClick={() => {
                                        router.push(`/campaigns/${campaign.id}/edit`);
                                        setShowMenu(false);
                                    }}
                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#2D2D2D] text-left"
                                >
                                    <Edit2 size={14} />
                                    Edit
                                </button>
                                <button
                                    onClick={handleDelete}
                                    disabled={isDeleting}
                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-[#2D2D2D] text-left"
                                >
                                    <Trash2 size={14} />
                                    {isDeleting ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Platform + Budget */}
            <div className="flex items-center justify-between text-sm mb-4 pb-4 border-b border-[#2D2D2D]">
                <span className="text-mono text-gray-500">{campaign.platform}</span>
                <span className="text-mono text-white">${campaign.budget.toLocaleString()}</span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                    <p className="text-mono text-lg text-white">{campaign.impressions.toLocaleString()}</p>
                    <p className="text-label">Impr.</p>
                </div>
                <div>
                    <p className="text-mono text-lg text-white">{campaign.clicks.toLocaleString()}</p>
                    <p className="text-label">Clicks</p>
                </div>
                <div>
                    <p className="text-mono text-lg text-[#BFFF00]">{campaign.engagement_rate}%</p>
                    <p className="text-label">Eng.</p>
                </div>
            </div>

            {/* Link */}
            <Link
                href={`/campaigns/${campaign.id}`}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#BFFF00] transition-colors"
            >
                View Details
                <ArrowRight size={14} />
            </Link>
        </div>
    );
}
