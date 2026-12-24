import React from 'react';
import Motif, { MotifName } from '@/components/ui/Motif';
import { stackGroups } from '@/lib/skills-data';

const services: { title: string; description: string; motif: MotifName; colors: [string, string, string]; className: string }[] = [
    {
        title: 'Sites et applications',
        description: 'Des interfaces sur mesure, rapides et soignées avec Next.js et React, du site vitrine à l\'application métier.',
        motif: 'rosace',
        colors: ['#FFC24B', '#FFFFFF', '#5E2660'],
        className: 'bg-sunset text-ink',
    },
    {
        title: 'SaaS et backend',
        description: 'Architecture multi-tenant, files d\'attente, authentification, rôles et mise en production.',
        motif: 'losanges',
        colors: ['#F0602F', '#FFC24B', '#FFC3A6'],
        className: 'bg-dusk text-white',
    },
    {
        title: 'APIs et paiements',
        description: 'Wave, Orange Money, PayTech, PayDunya, WhatsApp Cloud et temps réel, avec webhooks sécurisés et réconciliation.',
        motif: 'soleil',
        colors: ['#FFC24B', '#FFFFFF', '#F0602F'],
        className: 'bg-noon text-ink',
    },
    {
        title: 'SEO technique',
        description: 'Référencement local, données structurées, pré-rendu et Core Web Vitals, pour être trouvé puis contacté.',
        motif: 'vagues',
        colors: ['#F0602F', '#5E2660', '#FFFFFF'],
        className: 'bg-dawn text-ink',
    },
];

const Services: React.FC = () => (
    <section id="services" data-covers-scene className="relative mt-[30svh] bg-sun text-ink">
        <h2 className="sr-only">Services</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2">
            {services.map((service) => (
                <div key={service.title} className={`group relative overflow-hidden min-h-[22rem] lg:min-h-[50vh] p-5 sm:p-8 flex flex-col justify-end ${service.className}`}>
                    <Motif
                        name={service.motif}
                        colors={service.colors}
                        className="motif absolute -right-14 -top-14 w-60 sm:w-80 lg:w-[23vw] lg:-right-[5vw] lg:-top-[5vw]"
                    />
                    <h3 className="relative font-display leading-[1.02] tracking-[-0.01em] text-[clamp(2rem,4vw,4.2rem)] max-w-[9em]">{service.title}</h3>
                    <p className="relative mt-4 max-w-[32rem] text-lg leading-relaxed font-medium">{service.description}</p>
                </div>
            ))}
        </div>

        <div className="px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {stackGroups.map((group) => (
                <div key={group.label}>
                    <h3 className="font-display text-xl sm:text-2xl">{group.label}</h3>
                    <p className="mt-3 text-base sm:text-lg leading-relaxed">{group.items.join(', ')}</p>
                </div>
            ))}
        </div>
    </section>
);

export default Services;
