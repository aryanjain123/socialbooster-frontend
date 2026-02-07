'use client';

import { useEffect, useState } from 'react';
import { analyticsApi, StatusBreakdown } from '@/lib/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const STATUS_COLORS: Record<string, string> = {
    Active: '#BFFF00',
    Draft: '#525252',
    Paused: '#F59E0B',
    Completed: '#3B82F6',
};

export default function StatusChart() {
    const [data, setData] = useState<StatusBreakdown[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const result = await analyticsApi.getByStatus();
                setData(result);
            } catch (error) {
                console.error('Failed to fetch status data:', error);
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

    const total = data.reduce((sum, item) => sum + item.count, 0);

    return (
        <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="count"
                        nameKey="status"
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        strokeWidth={0}
                    >
                        {data.map((entry) => (
                            <Cell
                                key={entry.status}
                                fill={STATUS_COLORS[entry.status] || '#525252'}
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                const item = payload[0].payload;
                                return (
                                    <div className="bg-[var(--dark-gray)] border border-[var(--mid-gray)] px-3 py-2">
                                        <p className="text-label">{item.status}</p>
                                        <p className="text-mono text-[var(--off-white)]">{item.count}</p>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>

            {/* Center label */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                    <p className="stat-value text-3xl">{total}</p>
                    <p className="stat-label">Total</p>
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 justify-center mt-4">
                {data.map((item) => (
                    <div key={item.status} className="flex items-center gap-2">
                        <div
                            className="w-2 h-2"
                            style={{ backgroundColor: STATUS_COLORS[item.status] || '#525252' }}
                        />
                        <span className="text-label">{item.status}</span>
                        <span className="text-mono text-xs text-[var(--off-white)]">{item.count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
