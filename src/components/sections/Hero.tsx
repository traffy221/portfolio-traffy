'use client';

import React, { useRef } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import Tape from '@/components/ui/Tape';

const tickerItems = [
    '#1 Google Maps en 23 jours',
    '115+ endpoints d\'API',
    'Wave · Orange Money · PayTech',
    'Streaming HLS',
    'Next.js · React · Node.js · Laravel',
    'Disponible en freelance',
];

const headlineClass = 'font-display uppercase leading-[0.86] text-[40vw] sm:text-[min(23vw,36vh)]';

const Hero: React.FC = () => {
    const spotlightRef = useRef<HTMLDivElement>(null);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const layer = spotlightRef.current;
        if (!layer) return;
        const rect = layer.getBoundingClientRect();
        layer.style.setProperty('--x', `${e.clientX - rect.left}px`);
        layer.style.setProperty('--y', `${e.clientY - rect.top}px`);
    };

    return (
        <section id="top" className="flex flex-col min-h-svh pt-16 bg-ink overflow-hidden">
            <div className="flex-1 flex flex-col justify-end px-5 sm:px-8 pt-8 pb-8">
                <div className="relative" onPointerMove={handlePointerMove}>
                    <h1 className={headlineClass}>
                        <span className="hero-line"><span>Papa <br className="sm:hidden" />Daouda</span></span>
                        <span className="hero-line text-taxi"><span>Ndiaye</span></span>
                    </h1>
                    <div ref={spotlightRef} aria-hidden="true" className={`spotlight absolute inset-0 pointer-events-none ${headlineClass}`}>
                        <span className="hero-line text-taxi"><span>Papa <br className="sm:hidden" />Daouda</span></span>
                        <span className="hero-line text-paper"><span>Ndiaye</span></span>
                    </div>
                </div>

                <div className="fade-up mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
                    <p className="max-w-2xl text-xl sm:text-2xl leading-snug">
                        Développeur full-stack freelance à Thiès. Je conçois des sites qui marquent, des plateformes SaaS et des paiements Mobile Money qui fonctionnent.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <a href="#projets" className="min-h-12 px-6 py-3 bg-taxi text-ink font-semibold flex items-center gap-2 hover:bg-paper transition-colors">
                            Voir les projets
                            <ArrowDownRight className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <a href="/cv.pdf" download className="min-h-12 px-6 py-3 border border-paper font-semibold flex items-center gap-2 hover:bg-paper hover:text-ink transition-colors">
                            Télécharger le CV
                            <Download className="w-5 h-5" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>

            <Tape items={tickerItems} />
        </section>
    );
};

export default Hero;
