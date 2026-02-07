'use client';

import { useEffect, useState } from 'react';
import { NewsArticle, newsApi } from '@/lib/api';
import NewsCard from '@/components/NewsCard';
import { Search, Zap } from 'lucide-react';

const suggestedTopics = [
    'Instagram Strategy',
    'TikTok Marketing',
    'LinkedIn B2B',
    'Social Commerce',
    'Influencer Marketing',
    'Video Marketing',
    'User Generated Content',
    'Social Analytics'
];

export default function ContentIdeasPage() {
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('social media marketing');
    const [activeQuery, setActiveQuery] = useState('social media marketing');

    useEffect(() => {
        fetchArticles(activeQuery);
    }, [activeQuery]);

    const fetchArticles = async (query: string) => {
        setLoading(true);
        setError(null);
        try {
            const data = await newsApi.getSuggestions(query, 12);
            setArticles(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load content');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            setActiveQuery(searchQuery.trim());
        }
    };

    return (
        <div>
            {/* Header */}
            <header style={{ marginBottom: '48px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ width: '56px', height: '56px', background: '#BFFF00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Zap size={24} style={{ color: '#0A0A0A' }} />
                    </div>
                    <div>
                        <p className="text-label" style={{ marginBottom: '12px' }}>Inspiration</p>
                        <h1 className="text-headline">
                            CONTENT<br />
                            <span className="accent-text">IDEAS</span>
                        </h1>
                    </div>
                </div>
                <p className="text-body" style={{ maxWidth: '600px', marginTop: '24px' }}>
                    Discover trending topics and articles to inspire your next campaign.
                </p>
            </header>

            {/* Divider */}
            <div className="divider" style={{ marginBottom: '32px' }} />

            {/* Search */}
            <form onSubmit={handleSearch} style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#525252' }} />
                        <input
                            type="text"
                            placeholder="Search for content ideas..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input"
                            style={{ paddingLeft: '44px' }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        Search
                    </button>
                </div>
            </form>

            {/* Topics */}
            <div style={{ marginBottom: '48px' }}>
                <p className="text-label" style={{ marginBottom: '16px' }}>Trending Topics</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {suggestedTopics.map((topic) => (
                        <button
                            key={topic}
                            onClick={() => {
                                setSearchQuery(topic);
                                setActiveQuery(topic);
                            }}
                            style={{
                                padding: '10px 16px',
                                fontSize: '11px',
                                fontFamily: 'var(--font-mono)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                border: '1px solid',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease',
                                background: activeQuery === topic ? '#BFFF00' : 'transparent',
                                color: activeQuery === topic ? '#0A0A0A' : '#A3A3A3',
                                borderColor: activeQuery === topic ? '#BFFF00' : '#2D2D2D',
                            }}
                        >
                            {topic}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results */}
            {error ? (
                <div style={{ border: '1px solid rgba(239, 68, 68, 0.3)', padding: '48px', textAlign: 'center' }}>
                    <p style={{ color: '#F87171', marginBottom: '16px' }}>{error}</p>
                    <button onClick={() => fetchArticles(activeQuery)} className="btn btn-secondary">
                        Retry
                    </button>
                </div>
            ) : loading ? (
                <div style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="spinner" />
                </div>
            ) : articles.length === 0 ? (
                <div style={{ border: '1px solid #2D2D2D', padding: '64px', textAlign: 'center' }}>
                    <p className="text-title" style={{ marginBottom: '8px' }}>No results found</p>
                    <p className="text-body">Try a different search term</p>
                </div>
            ) : (
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <h2 className="text-title">Results for &ldquo;{activeQuery}&rdquo;</h2>
                        <span className="text-mono" style={{ color: '#525252' }}>{articles.length} articles</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                        {articles.map((article, index) => (
                            <NewsCard key={article.url || index} article={article} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
