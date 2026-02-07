'use client';

import { NewsArticle } from '@/lib/api';
import { ExternalLink, Calendar } from 'lucide-react';

interface NewsCardProps {
    article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
    const formatDate = (dateStr: string | null) => {
        if (!dateStr) return null;
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
    };

    const formattedDate = formatDate(article.published_at);

    return (
        <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card hover-border group block"
        >
            {/* Image */}
            {article.image_url && (
                <div className="aspect-video bg-[var(--dark-gray)] -mx-[var(--space-5)] -mt-[var(--space-5)] mb-4 overflow-hidden">
                    <img
                        src={article.image_url}
                        alt=""
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                </div>
            )}

            {/* Source & Date */}
            <div className="flex items-center justify-between mb-3">
                <span className="text-label text-[var(--accent)]">{article.source}</span>
                {formattedDate && (
                    <span className="text-label flex items-center gap-1">
                        <Calendar size={10} />
                        {formattedDate}
                    </span>
                )}
            </div>

            {/* Title */}
            <h3 className="text-title line-clamp-2 mb-2 group-hover:text-[var(--accent)] transition-colors">
                {article.title}
            </h3>

            {/* Description */}
            {article.description && (
                <p className="text-body line-clamp-2 mb-4">
                    {article.description}
                </p>
            )}

            {/* CTA */}
            <div className="flex items-center gap-2 text-mono text-xs text-[var(--gray)] group-hover:text-[var(--accent)] transition-colors">
                Read Article
                <ExternalLink size={12} />
            </div>
        </a>
    );
}
