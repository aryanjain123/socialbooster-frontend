'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { campaignApi, analyticsApi, AnalyticsSummary, Campaign } from '@/lib/api';
import StatusChart from '@/components/charts/StatusChart';
import PlatformChart from '@/components/charts/PlatformChart';
import { ArrowRight, TrendingUp, DollarSign, Eye, MousePointer } from 'lucide-react';

export default function Dashboard() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [summaryData, campaignsData] = await Promise.all([
          analyticsApi.getSummary(),
          campaignApi.getAll()
        ]);
        setSummary(summaryData);
        setCampaigns(campaignsData.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner" />
      </div>
    );
  }

  const stats = [
    { label: 'Total Campaigns', value: summary?.total_campaigns || 0, icon: TrendingUp },
    { label: 'Active Now', value: summary?.active_campaigns || 0, icon: TrendingUp, accent: true },
    { label: 'Total Budget', value: `$${(summary?.total_budget || 0).toLocaleString()}`, icon: DollarSign },
    { label: 'Avg. Engagement', value: `${(summary?.average_engagement_rate || 0).toFixed(1)}%`, icon: TrendingUp },
  ];

  return (
    <div>
      {/* Header */}
      <header style={{ marginBottom: '48px' }}>
        <p className="text-label" style={{ marginBottom: '16px' }}>Overview / Dashboard</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h1 className="text-display">
            CAMPAIGN<br />
            <span className="accent-text">CONTROL</span>
          </h1>
          <Link href="/campaigns/new" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
            Create Campaign
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      {/* Divider */}
      <div className="divider" style={{ marginBottom: '48px' }} />

      {/* Stats Grid */}
      <section style={{ marginBottom: '48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <Icon size={16} style={{ color: '#525252' }} />
                  <span className="text-label">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className={`stat-value ${stat.accent ? 'stat-value-accent' : ''}`}>
                  {stat.value}
                </p>
                <p className="stat-label">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Metrics Row */}
      <section style={{ marginBottom: '48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Eye size={20} className="accent-text" />
            <div>
              <p className="stat-value" style={{ fontSize: '1.5rem' }}>{(summary?.total_impressions || 0).toLocaleString()}</p>
              <p className="stat-label">Impressions</p>
            </div>
          </div>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <MousePointer size={20} className="accent-text" />
            <div>
              <p className="stat-value" style={{ fontSize: '1.5rem' }}>{(summary?.total_clicks || 0).toLocaleString()}</p>
              <p className="stat-label">Clicks</p>
            </div>
          </div>
        </div>
      </section>

      {/* Charts */}
      <section style={{ marginBottom: '48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #2D2D2D' }}>
              <h2 className="text-title">By Status</h2>
              <span className="text-label">Distribution</span>
            </div>
            <StatusChart />
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #2D2D2D' }}>
              <h2 className="text-title">By Platform</h2>
              <span className="text-label">Breakdown</span>
            </div>
            <PlatformChart />
          </div>
        </div>
      </section>

      {/* Recent Campaigns */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 className="text-title">Recent Campaigns</h2>
          <Link href="/campaigns" className="btn btn-ghost">
            View All
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {/* Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '5fr 2fr 2fr 2fr 1fr', background: '#141414' }}>
            <div className="table-header">Name</div>
            <div className="table-header">Platform</div>
            <div className="table-header">Status</div>
            <div className="table-header" style={{ textAlign: 'right' }}>Budget</div>
            <div className="table-header"></div>
          </div>

          {/* Rows */}
          {campaigns.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center' }}>
              <p className="text-body" style={{ marginBottom: '16px' }}>No campaigns yet</p>
              <Link href="/campaigns/new" className="btn btn-primary">
                Create Your First Campaign
              </Link>
            </div>
          ) : (
            campaigns.map((campaign) => (
              <Link
                key={campaign.id}
                href={`/campaigns/${campaign.id}`}
                style={{ display: 'grid', gridTemplateColumns: '5fr 2fr 2fr 2fr 1fr' }}
                className="table-row group"
              >
                <div className="table-cell" style={{ fontWeight: 500, color: 'white' }}>
                  {campaign.name}
                </div>
                <div className="table-cell text-mono">
                  {campaign.platform}
                </div>
                <div className="table-cell">
                  <span className={`badge badge-${campaign.status.toLowerCase()}`}>
                    {campaign.status}
                  </span>
                </div>
                <div className="table-cell text-mono" style={{ textAlign: 'right' }}>
                  ${campaign.budget.toLocaleString()}
                </div>
                <div className="table-cell" style={{ textAlign: 'right' }}>
                  <ArrowRight size={14} style={{ color: '#525252' }} />
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
