'use client';

import { useEffect, useState } from 'react';
import { analyticsApi, PlatformBreakdown } from '@/lib/api';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';

const PLATFORM_COLORS: Record<string, string> = {
    Instagram: '#E4405F',
    Facebook: '#1877F2',
    Twitter: '#A3A3A3',
    LinkedIn: '#0A66C2',
    TikTok: '#FAFAFA',
};

export default function PlatformChart() {
    const [data, setData] = useState<PlatformBreakdown[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const result = await analyticsApi.getByPlatform();
                setData(result);
            } catch (error) {
                console.error('Failed to fetch platform data:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="h-64 flex items-center justify-center">
                <div className="spinner" />
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center">
                <p className="text-body">No data available</p>
            </div>
        );
    }

    return (
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="horizontal" barCategoryGap="20%">
                    <XAxis
                        dataKey="platform"
                        tick={{ fill: '#A3A3A3', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                        axisLine={{ stroke: '#2D2D2D' }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fill: '#525252', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                        axisLine={false}
                        tickLine={false}
                        width={30}
                    />
                    <Tooltip
                        cursor={{ fill: 'rgba(191, 255, 0, 0.05)' }}
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                const item = payload[0].payload as PlatformBreakdown;
                                return (
                                    <div className="bg-[var(--dark-gray)] border border-[var(--mid-gray)] px-3 py-2">
                                        <p className="text-label">{item.platform}</p>
                                        <p className="text-mono text-[var(--off-white)]">{item.count} campaigns</p>
                                        <p className="text-mono text-[var(--accent)]">${item.total_budget.toLocaleString()}</p>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Bar dataKey="count" radius={0}>
                        {data.map((entry) => (
                            <Cell
                                key={entry.platform}
                                fill={PLATFORM_COLORS[entry.platform] || '#BFFF00'}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
