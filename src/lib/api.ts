/**
 * API client for communicating with the backend
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Types
export interface Campaign {
    id: string;
    name: string;
    description: string | null;
    platform: 'Instagram' | 'Facebook' | 'Twitter' | 'LinkedIn' | 'TikTok';
    status: 'Draft' | 'Active' | 'Paused' | 'Completed';
    budget: number;
    target_audience: string | null;
    start_date: string | null;
    end_date: string | null;
    engagement_rate: number;
    impressions: number;
    clicks: number;
    created_at: string;
    updated_at: string;
}

export interface CampaignCreate {
    name: string;
    description?: string;
    platform: Campaign['platform'];
    status?: Campaign['status'];
    budget?: number;
    target_audience?: string;
    start_date?: string;
    end_date?: string;
    engagement_rate?: number;
    impressions?: number;
    clicks?: number;
}

export interface CampaignUpdate extends Partial<CampaignCreate> { }

export interface AnalyticsSummary {
    total_campaigns: number;
    active_campaigns: number;
    total_budget: number;
    total_impressions: number;
    total_clicks: number;
    average_engagement_rate: number;
}

export interface StatusBreakdown {
    status: string;
    count: number;
}

export interface PlatformBreakdown {
    platform: string;
    count: number;
    total_budget: number;
}

export interface NewsArticle {
    title: string;
    description: string | null;
    url: string;
    image_url: string | null;
    published_at: string | null;
    source: string;
}

// API Functions
async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
        throw new Error(error.detail || 'An error occurred');
    }

    return response.json();
}

// Campaign API
export const campaignApi = {
    getAll: () => fetchAPI<Campaign[]>('/api/campaigns'),

    getById: (id: string) => fetchAPI<Campaign>(`/api/campaigns/${id}`),

    create: (data: CampaignCreate) =>
        fetchAPI<Campaign>('/api/campaigns', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    update: (id: string, data: CampaignUpdate) =>
        fetchAPI<Campaign>(`/api/campaigns/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    delete: (id: string) =>
        fetchAPI<{ message: string }>(`/api/campaigns/${id}`, {
            method: 'DELETE',
        }),
};

// Analytics API
export const analyticsApi = {
    getSummary: () => fetchAPI<AnalyticsSummary>('/api/analytics/summary'),

    getByStatus: () => fetchAPI<StatusBreakdown[]>('/api/analytics/by-status'),

    getByPlatform: () => fetchAPI<PlatformBreakdown[]>('/api/analytics/by-platform'),
};

// News API
export const newsApi = {
    getSuggestions: (query: string = 'social media marketing', limit: number = 10) =>
        fetchAPI<NewsArticle[]>(`/api/news/suggestions?query=${encodeURIComponent(query)}&limit=${limit}`),
};
