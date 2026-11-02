import React from 'react';
import { stackGroups } from '@/lib/skills-data';

const services = [
    {
        title: 'Sites & applications',
        description: 'Des interfaces sur mesure, rapides et soignées avec Next.js et React, du site vitrine à l\'application métier.',
    },
    {
        title: 'SaaS & backend',
        description: 'Architecture multi-tenant, files d\'attente, authentification, rôles et mise en production.',
    },
    {
        title: 'APIs & paiements',
        description: 'Wave, Orange Money, PayTech, PayDunya, WhatsApp Cloud et temps réel, avec webhooks sécurisés et réconciliation.',
    },
    {
        title: 'SEO technique',
        description: 'Référencement local, données structurées, pré-rendu et Core Web Vitals, pour être trouvé puis contacté.',
    },
];

const Services: React.FC = () => {
    return (
        <section id="services" className="bg-paper text-ink px-5 sm:px-8 py-20 sm:py-28">
            <h2 className="font-display uppercase leading-[0.9] text-[clamp(72px,15vw,250px)]">Services</h2>

            <div className="mt-12 border-t-2 border-ink">
                {services.map((service, index) => (
                    <div
                        key={service.title}
                        className="group grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-2 py-6 border-b-2 border-ink hover:bg-taxi transition-colors"
                    >
                        <span className="md:col-span-1 font-mono text-sm pt-2 md:pl-3">{String(index + 1).padStart(2, '0')}</span>
                        <h3 className="md:col-span-6 font-display uppercase text-5xl sm:text-7xl leading-none transition-transform duration-300 group-hover:translate-x-3">
                            {service.title}
                        </h3>
                        <p className="md:col-span-5 text-lg leading-relaxed md:pr-3 md:pt-1">{service.description}</p>
                    </div>
                ))}
            </div>

            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stackGroups.map((group) => (
                    <div key={group.label}>
                        <h3 className="font-mono text-sm uppercase mb-3">{group.label}</h3>
                        <ul className="space-y-1 font-medium">
                            {group.items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
