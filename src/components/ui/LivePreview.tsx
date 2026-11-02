'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MousePointerClick, X } from 'lucide-react';
import { Project } from '@/lib/projects-data';

const VIEWPORT_WIDTH = 1440;
const VIEWPORT_HEIGHT = 900;
const REVEAL_DELAY = 4000;

/* Écran de projection : capture d'abord, puis site en direct dès qu'il approche de l'écran */
const LivePreview: React.FC<{ project: Project }> = ({ project }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0);
    const [shouldLoad, setShouldLoad] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isExploring, setIsExploring] = useState(false);

    const hostname = project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, '') : '';

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const resizeObserver = new ResizeObserver(([entry]) => {
            setScale(entry.contentRect.width / VIEWPORT_WIDTH);
        });
        resizeObserver.observe(container);

        // Sur mobile, on garde la capture pour économiser les données
        const canEmbed = project.embeddable && window.matchMedia('(min-width: 900px)').matches;
        if (!canEmbed) return () => resizeObserver.disconnect();

        const intersectionObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setShouldLoad(true);
                intersectionObserver.disconnect();
            }
        }, { rootMargin: '300px' });
        intersectionObserver.observe(container);

        return () => {
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
        };
    }, [project.embeddable]);

    return (
        <div className="border border-line bg-coal shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
            <div ref={containerRef} className="relative w-full aspect-[16/10] overflow-hidden bg-ink">
                {project.poster && (
                    <Image
                        src={project.poster}
                        alt={`Page d'accueil de ${project.title}`}
                        fill
                        sizes="(min-width: 1500px) 1400px, 100vw"
                        className="object-cover object-top"
                    />
                )}
                {shouldLoad && scale > 0 && (
                    <iframe
                        src={project.liveUrl}
                        title={`Aperçu en direct de ${project.title}`}
                        loading="lazy"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        tabIndex={isExploring ? 0 : -1}
                        // La capture reste visible le temps que le site finisse de s'afficher
                        onLoad={() => setTimeout(() => setIsLoaded(true), REVEAL_DELAY)}
                        className={`absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${isExploring ? '' : 'pointer-events-none'}`}
                        style={{ width: VIEWPORT_WIDTH, height: VIEWPORT_HEIGHT, transform: `scale(${scale})` }}
                    />
                )}
            </div>

            <div className="flex items-center justify-between gap-4 min-h-12 px-4 border-t border-line font-mono text-xs">
                <span className="flex items-center gap-2 truncate text-muted">
                    {isLoaded && <span className="w-2 h-2 shrink-0 rounded-full bg-taxi" aria-hidden="true" />}
                    {hostname}
                    {isLoaded && <span className="text-paper">· en direct</span>}
                </span>
                {isLoaded && (
                    <button
                        type="button"
                        onClick={() => setIsExploring(!isExploring)}
                        aria-pressed={isExploring}
                        className="shrink-0 min-h-9 px-3 flex items-center gap-2 bg-taxi text-ink font-medium hover:bg-paper transition-colors"
                    >
                        {isExploring ? <X className="w-4 h-4" aria-hidden="true" /> : <MousePointerClick className="w-4 h-4" aria-hidden="true" />}
                        {isExploring ? 'Quitter le site' : 'Explorer le site ici'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default LivePreview;
