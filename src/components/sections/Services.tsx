'use client';

import React, { useState } from 'react';
import { Code2, Rocket, LineChart, Sparkles, ArrowRight, Server, ShieldCheck, Cpu, CheckCircle2, Zap, Terminal, Lock, Globe, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface ServiceDetail {
    id: string;
    number: string;
    title: string;
    category: string;
    subtitle: string;
    description: string;
    longDescription: string;
    deliverables: string[];
    techStack: string[];
    badge: string;
    icon: React.ReactNode;
    gradient: string;
    borderColor: string;
    glowColor: string;
    accentText: string;
    metrics: { label: string; value: string }[];
}

const servicesData: ServiceDetail[] = [
    {
        id: 'web-apps',
        number: '01',
        title: 'Applications Web & Platforms High-Perf',
        category: 'Frontend & Full-Stack',
        subtitle: 'Next.js 16 · React 19 · TypeScript · Tailwind CSS',
        description: 'Conception et développement d\'applications web sur-mesure, réactives et évolutives. Interfaces modernes, architectures Next.js App Router et expérience utilisateur sans aucun compromis.',
        longDescription: 'Nous développons des applications web modernes optimisées pour la rapidité et la conversion. En combinant la puissance du serveur Next.js 16 avec React 19 et TypeScript strict, chaque composant est conçu avec un design system modulaire (Shadcn/UI, Tailwind CSS) et des animations au scroll fluides (GSAP, Framer Motion).',
        deliverables: [
            'Architecture Next.js 16 App Router & React 19',
            'Design System Responsive & Accessible (Tailwind CSS, Dark Mode)',
            'State Management réactif (Zustand, React Query)',
            'Optimisation intégrale du rendu (SSR, SSG, ISR, Dynamic Caching)',
            'Codebase TypeScript 100% typé et documenté'
        ],
        techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Zustand'],
        badge: 'Frontend Excellence',
        icon: <Code2 className="w-7 h-7" />,
        gradient: 'from-cyan-500 via-teal-400 to-blue-600',
        borderColor: 'group-hover:border-cyan-500/50',
        glowColor: 'group-hover:shadow-[0_0_50px_rgba(6,182,212,0.18)]',
        accentText: 'text-cyan-400',
        metrics: [
            { label: 'Score Lighthouse', value: '98/100' },
            { label: 'Temps de Rendu', value: '< 100ms' }
        ]
    },
    {
        id: 'saas-architecture',
        number: '02',
        title: 'Architecture SaaS Multi-Tenant & Backend',
        category: 'Backend & Data Engineering',
        subtitle: 'Clean Architecture · Node.js · PostgreSQL · Redis',
        description: 'Développement de systèmes backend scalables et de plateformes SaaS multi-entreprises. Isolation stricte des tenants, files d\'attente distribuées et sécurité avancée.',
        longDescription: 'Implémentation de backend robustes selon les principes de la Clean Architecture. Isolation logique ou physique par base de données pour chaque entreprise cliente, gestion d\'abonnements, files d\'attente asynchrones à fort volume avec BullMQ et Redis, et authentification sécurisée.',
        deliverables: [
            'Architecture Multi-tenant isolée (PostgreSQL / Supabase RLS)',
            'Clean Architecture (Domain-Driven Design, Controllers, Services)',
            'Traitement asynchrone distribué (BullMQ, Redis Queues)',
            'Authentification JWT, OAuth2 & Contrôle d\'accès RBAC 4 rôles',
            'Déploiement CI/CD Docker & Monitoring de Production (Railway, Netlify)'
        ],
        techStack: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Redis', 'BullMQ', 'Docker', 'Prisma'],
        badge: 'Backend & SaaS',
        icon: <Server className="w-7 h-7" />,
        gradient: 'from-violet-500 via-purple-500 to-indigo-600',
        borderColor: 'group-hover:border-violet-500/50',
        glowColor: 'group-hover:shadow-[0_0_50px_rgba(139,92,246,0.18)]',
        accentText: 'text-violet-400',
        metrics: [
            { label: 'Capacité Queue', value: '10k req/min' },
            { label: 'Isolation Tenant', value: '100% Stricte' }
        ]
    },
    {
        id: 'api-automation',
        number: '03',
        title: 'Ingénierie APIs, Webhooks & Automation',
        category: 'Integration & Real-Time Systems',
        subtitle: 'Meta WhatsApp API · Socket.IO · Payment Gateway',
        description: 'Intégration d\'APIs métier complexes, webhooks temps réel sécurisés HMAC et passerelles de paiement Mobile Money UEMOA (Wave, Orange Money, PayTech).',
        longDescription: 'Connexion de vos applications à l\'écosystème global : messagerie automatisée WhatsApp Cloud API avec vérification HMAC et chiffrement AES-256 des secrets, synchronisation de données en temps réel via WebSockets/Socket.IO et réconciliation automatique des transactions Mobile Money.',
        deliverables: [
            'Intégration API Cloud Meta WhatsApp (Campagnes & Webhooks HMAC)',
            'Passerelles Paiement Mobile Money UEMOA (Wave, Orange Money, PayTech, PayDunya)',
            'Serveur WebSockets Temps Réel Multi-agents (Socket.IO)',
            'Moteur de réconciliation automatique des paiements et cron jobs',
            'Documentation OpenAPI / Swagger & SDKs personnalisés'
        ],
        techStack: ['API WhatsApp Cloud', 'Socket.IO', 'WebSockets', 'HMAC AES-256', 'PayTech', 'PayDunya', 'SoftPay'],
        badge: 'Temps Réel & Sécurité',
        icon: <LineChart className="w-7 h-7" />,
        gradient: 'from-amber-400 via-orange-500 to-rose-600',
        borderColor: 'group-hover:border-amber-500/50',
        glowColor: 'group-hover:shadow-[0_0_50px_rgba(245,158,11,0.18)]',
        accentText: 'text-amber-400',
        metrics: [
            { label: 'Latence Socket', value: '< 40ms' },
            { label: 'Sécurité Webhook', value: 'HMAC SHA256' }
        ]
    },
    {
        id: 'seo-performance',
        number: '04',
        title: 'SEO Technique, Performance & Conversions',
        category: 'SEO & Growth Engineering',
        subtitle: 'Core Web Vitals · JSON-LD · Local SEO · Puppeteer',
        description: 'Propulsez votre visibilité sur Google et IA. Positionnement rapide en 1ère page (#1 Google Maps sur DepannXpress en 23j) et taux de conversion optimisé.',
        longDescription: 'Un SEO axé sur le code et les données structurées. Nous configurons des microdonnées JSON-LD avancées, des temps de chargement ultra-rapides pour satisfaire les Core Web Vitals de Google, et un pré-rendu automatique via Puppeteer pour les applications SPA réactives.',
        deliverables: [
            'Audit SEO technique complet & données structurées JSON-LD',
            'Optimisation poussée des Core Web Vitals (LCP < 1.2s, CLS = 0)',
            'Stratégie SEO Local & Google Business Profile (#1 Google Maps)',
            'Pre-rendering dynamique Puppeteer pour indexation SPA/React',
            'Rapports d\'impact d\'audience (+30% de trafic organique en 3 mois)'
        ],
        techStack: ['JSON-LD', 'Core Web Vitals', 'Puppeteer', 'SEO Local', 'OpenGraph', 'Schema.org', 'Analytics'],
        badge: '+30% Trafic Organique',
        icon: <Rocket className="w-7 h-7" />,
        gradient: 'from-emerald-400 via-teal-400 to-cyan-600',
        borderColor: 'group-hover:border-emerald-500/50',
        glowColor: 'group-hover:shadow-[0_0_50px_rgba(16,185,129,0.18)]',
        accentText: 'text-emerald-400',
        metrics: [
            { label: 'Impact SEO', value: 'Top 1 Maps' },
            { label: 'Conversion CTR', value: '6.8%' }
        ]
    }
];

const Services: React.FC = () => {
    const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

    return (
        <section id="services" className="py-32 px-6 lg:px-12 bg-[#050508] relative overflow-hidden">
            {/* Background Aurora Blobs */}
            <div className="absolute top-1/4 right-0 w-[700px] h-[700px] bg-gradient-to-br from-cyan-500/15 via-teal-500/10 to-transparent rounded-full blur-[170px] pointer-events-none aurora-blob-1"></div>
            <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-gradient-to-tl from-violet-600/15 via-purple-500/10 to-transparent rounded-full blur-[170px] pointer-events-none aurora-blob-2"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="w-full mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/[0.08] pb-12">
                    <div className="max-w-3xl space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111118] border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                            <span className="text-xs font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold">
                                Champ d&apos;Expertise Ingénierie
                            </span>
                        </div>
                        <h2 className="text-4xl sm:text-6xl md:text-7xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] tracking-tight leading-[1.05]">
                            Services &amp; Solutions <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
                                Sur-Mesure.
                            </span>
                        </h2>
                    </div>

                    <div className="max-w-md space-y-4">
                        <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-base leading-relaxed">
                            Accompagnement de bout en bout : de la modélisation d&apos;architecture au déploiement cloud haute disponibilité. Axé sur la performance, la sécurité et l&apos;impact métier direct.
                        </p>
                        <div className="flex items-center gap-4 text-xs font-[family-name:var(--font-mono)] font-bold text-cyan-400">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                                <Zap className="w-3.5 h-3.5" /> High Performance
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400">
                                <Lock className="w-3.5 h-3.5" /> Enterprise Security
                            </span>
                        </div>
                    </div>
                </div>

                {/* 2x2 Bento Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {servicesData.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                            onClick={() => setSelectedService(service)}
                            className={`group cursor-pointer relative bg-[#111118]/80 backdrop-blur-xl rounded-3xl p-8 lg:p-10 border border-white/[0.08] ${service.borderColor} ${service.glowColor} transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)]`}
                        >
                            {/* Glowing Top Accent Bar */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500`}></div>

                            <div>
                                {/* Top Badges & Number Header */}
                                <div className="flex items-start justify-between gap-4 mb-8">
                                    <div className={`w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center ${service.accentText} group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl`}>
                                        {service.icon}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="px-3 py-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#8888A0] uppercase tracking-wider">
                                            {service.badge}
                                        </span>
                                        <span className="text-3xl font-[family-name:var(--font-mono)] font-extrabold text-white/[0.12] group-hover:text-white/[0.3] transition-colors">
                                            {service.number}
                                        </span>
                                    </div>
                                </div>

                                {/* Title & Subtitle */}
                                <h3 className="text-2xl lg:text-3xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] mb-2 group-hover:text-cyan-400 transition-colors leading-tight">
                                    {service.title}
                                </h3>
                                <p className="text-xs font-[family-name:var(--font-mono)] font-bold text-violet-400/90 mb-5 tracking-wide">
                                    {service.subtitle}
                                </p>

                                {/* Short Description */}
                                <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-sm leading-relaxed mb-8">
                                    {service.description}
                                </p>

                                {/* Feature Highlights List */}
                                <div className="space-y-2.5 mb-8">
                                    {service.deliverables.slice(0, 3).map((item, i) => (
                                        <div key={i} className="flex items-center gap-2.5 text-xs font-[family-name:var(--font-body)] text-[#C0C0D0]">
                                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${service.accentText}`} />
                                            <span className="truncate">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Bottom Bar with Tech Pills & Action Button */}
                            <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between gap-4">
                                <div className="flex flex-wrap gap-1.5">
                                    {service.techStack.slice(0, 4).map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#66667D] group-hover:text-[#F0F0F5] group-hover:border-white/[0.12] transition-all"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <button className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#8888A0] group-hover:text-white group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-violet-500 group-hover:border-transparent transition-all shrink-0">
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA Banner */}
                <div className="relative rounded-3xl bg-gradient-to-r from-[#111118] via-[#161622] to-[#111118] border border-white/[0.08] p-8 lg:p-12 overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="space-y-2 relative z-10 max-w-xl">
                        <span className="text-xs font-[family-name:var(--font-mono)] font-bold uppercase tracking-widest text-cyan-400">
                            Projet Web, SaaS ou Architecture à Concrétiser ?
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-[family-name:var(--font-heading)] font-extrabold text-white leading-tight">
                            Construisons une solution technique sur-mesure &amp; performante.
                        </h3>
                    </div>
                    <a
                        href="#contact"
                        className="relative z-10 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shrink-0"
                    >
                        <span>Discuter de votre projet</span>
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>

            {/* 🔍 Deep Technical Service Drawer / Modal */}
            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10" onClick={() => setSelectedService(null)}>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/85 backdrop-blur-md"></motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 30, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.96 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full max-w-3xl bg-[#111118] border border-white/[0.1] rounded-3xl p-8 md:p-12 overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.9)] space-y-8 max-h-[90vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Top Header */}
                            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
                                <div className="space-y-2">
                                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-[family-name:var(--font-mono)] font-bold text-cyan-400">
                                        <span>{selectedService.category}</span>
                                    </div>
                                    <h3 className="text-3xl font-[family-name:var(--font-heading)] font-extrabold text-white">
                                        {selectedService.title}
                                    </h3>
                                    <p className="text-xs font-[family-name:var(--font-mono)] text-violet-400 font-bold">
                                        {selectedService.subtitle}
                                    </p>
                                </div>
                                <button onClick={() => setSelectedService(null)} className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#8888A0] hover:text-white transition-colors shrink-0">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Detailed Description */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-[family-name:var(--font-heading)] font-bold uppercase tracking-wider text-[#8888A0]">
                                    Présentation &amp; Périmètre
                                </h4>
                                <p className="text-[#C0C0D0] font-[family-name:var(--font-body)] text-sm leading-relaxed">
                                    {selectedService.longDescription}
                                </p>
                            </div>

                            {/* Key Metrics */}
                            <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-[#050508] border border-white/[0.06]">
                                {selectedService.metrics.map((m, i) => (
                                    <div key={i} className="space-y-1">
                                        <span className="text-[10px] font-[family-name:var(--font-mono)] text-[#66667D] uppercase tracking-wider block font-bold">{m.label}</span>
                                        <span className="text-2xl font-[family-name:var(--font-heading)] font-extrabold text-cyan-400">{m.value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Full Deliverables Checklist */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-[family-name:var(--font-heading)] font-bold uppercase tracking-wider text-[#8888A0]">
                                    Livrables &amp; Inclus
                                </h4>
                                <div className="space-y-3">
                                    {selectedService.deliverables.map((del, i) => (
                                        <div key={i} className="flex items-center gap-3 text-xs font-[family-name:var(--font-body)] text-[#E0E0F0] p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${selectedService.accentText}`} />
                                            <span>{del}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Technologies Used */}
                            <div className="space-y-3">
                                <h4 className="text-sm font-[family-name:var(--font-heading)] font-bold uppercase tracking-wider text-[#8888A0]">
                                    Stack Technique Utilisée
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedService.techStack.map((tech) => (
                                        <span key={tech} className="px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-[family-name:var(--font-mono)] font-bold text-white">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Modal Action CTA */}
                            <div className="pt-4 flex items-center justify-end gap-4 border-t border-white/[0.08]">
                                <a
                                    href="#contact"
                                    onClick={() => setSelectedService(null)}
                                    className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-95 transition-all"
                                >
                                    Commander ce service
                                </a>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Services;
