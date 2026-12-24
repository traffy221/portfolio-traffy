import React from 'react';
import { ArrowDown, Download } from 'lucide-react';
import HonkButton from '@/components/ui/HonkButton';
import { heroStop } from '@/lib/journey-stops';

/* Le nom et le car sont dans SceneBackdrop, derrière cette section */
const Hero: React.FC = () => (
    <section id="top" data-stop className="relative min-h-svh flex flex-col justify-end px-5 sm:px-8 pb-6 sm:pb-8" style={{ color: heroStop.text }}>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            <p className="max-w-[26rem] text-lg sm:text-xl font-medium leading-snug">
                Développeur full-stack freelance à Thiès. Sites qui marquent, plateformes SaaS et paiements Mobile Money. Montez, je vous montre.
            </p>
            <div className="flex flex-wrap gap-2">
                <a href="#projets" className="btn bg-ink text-white hover:bg-sun hover:text-ink">
                    <ArrowDown className="w-5 h-5" aria-hidden="true" />
                    Voir les projets
                </a>
                <HonkButton />
                <a href="/cv.pdf" download className="btn bg-white text-ink hover:bg-sun">
                    <Download className="w-5 h-5" aria-hidden="true" />
                    CV
                </a>
            </div>
        </div>
    </section>
);

export default Hero;
