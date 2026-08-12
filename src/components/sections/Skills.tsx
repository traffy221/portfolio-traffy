'use client';

import React, { useState } from 'react';
import { skillsData, skillCategories } from '@/lib/skills-data';
import { Code2, Layers, Database, ShieldCheck, Server, Search, Sparkles, Terminal, CheckCircle2, Cpu, Zap, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categoryConfig: Record<string, { icon: React.ReactNode; color: string; gradient: string; borderColor: string; glow: string }> = {
    'Frontend': {
        icon: <Code2 className="w-6 h-6" />,
        color: 'text-cyan-400',
        gradient: 'from-cyan-500 via-teal-400 to-blue-600',
        borderColor: 'group-hover:border-cyan-500/40',
        glow: 'group-hover:shadow-[0_0_40px_rgba(6,182,212,0.18)]'
    },
    'Backend': {
        icon: <Server className="w-6 h-6" />,
        color: 'text-violet-400',
        gradient: 'from-violet-500 via-purple-500 to-indigo-600',
        borderColor: 'group-hover:border-violet-500/40',
        glow: 'group-hover:shadow-[0_0_40px_rgba(139,92,246,0.18)]'
    },
    'Bases de données': {
        icon: <Database className="w-6 h-6" />,
        color: 'text-emerald-400',
        gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
        borderColor: 'group-hover:border-emerald-500/40',
        glow: 'group-hover:shadow-[0_0_40px_rgba(16,185,129,0.18)]'
    },
    'Architecture & APIs': {
        icon: <Layers className="w-6 h-6" />,
        color: 'text-amber-400',
        gradient: 'from-amber-400 via-orange-500 to-rose-600',
        borderColor: 'group-hover:border-amber-500/40',
        glow: 'group-hover:shadow-[0_0_40px_rgba(245,158,11,0.18)]'
    },
    'DevOps & Outils': {
        icon: <ShieldCheck className="w-6 h-6" />,
        color: 'text-sky-400',
        gradient: 'from-sky-400 via-blue-500 to-indigo-600',
        borderColor: 'group-hover:border-sky-500/40',
        glow: 'group-hover:shadow-[0_0_40px_rgba(56,189,248,0.18)]'
    },
    'SEO technique': {
        icon: <Search className="w-6 h-6" />,
        color: 'text-rose-400',
        gradient: 'from-rose-400 via-pink-500 to-purple-600',
        borderColor: 'group-hover:border-rose-500/40',
        glow: 'group-hover:shadow-[0_0_40px_rgba(244,63,94,0.18)]'
    },
};

const Skills: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredCategories = activeFilter === 'all'
        ? skillCategories
        : skillCategories.filter(cat => cat === activeFilter);

    return (
        <section id="skills" className="py-32 px-6 lg:px-12 relative bg-[#050508] overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-gradient-to-br from-violet-600/15 via-purple-500/10 to-transparent rounded-full blur-[160px] pointer-events-none aurora-blob-1"></div>
            <div className="absolute bottom-10 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-cyan-500/15 via-teal-500/10 to-transparent rounded-full blur-[160px] pointer-events-none aurora-blob-2"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="w-full mb-16 flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111118] border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)] mb-6">
                        <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                        <span className="text-xs font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold">
                            Stack Technique &amp; Technologies
                        </span>
                    </div>

                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] leading-[1.05] tracking-tight mb-6 max-w-4xl">
                        Compétences <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
                            &amp; Outils d&apos;Ingénierie.
                        </span>
                    </h2>

                    <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-lg max-w-2xl leading-relaxed mb-10">
                        Un écosystème technologique moderne centré sur la Clean Architecture, la performance front-end et des backend SaaS haute disponibilité.
                    </p>

                    {/* Filter Pills Bar */}
                    <div className="inline-flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#111118]/80 backdrop-blur-xl border border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                        <button
                            onClick={() => setActiveFilter('all')}
                            className={`px-5 py-2.5 rounded-xl text-xs font-[family-name:var(--font-heading)] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                                activeFilter === 'all'
                                    ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20 scale-105'
                                    : 'text-[#8888A0] hover:text-white hover:bg-white/[0.04]'
                            }`}
                        >
                            <span>Tous ({skillsData.length})</span>
                        </button>
                        {skillCategories.map((cat) => {
                            const isActive = activeFilter === cat;
                            const count = skillsData.filter(s => s.category === cat).length;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setActiveFilter(cat)}
                                    className={`px-5 py-2.5 rounded-xl text-xs font-[family-name:var(--font-heading)] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20 scale-105'
                                            : 'text-[#8888A0] hover:text-white hover:bg-white/[0.04]'
                                    }`}
                                >
                                    <span>{cat}</span>
                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-[family-name:var(--font-mono)] ${isActive ? 'bg-white/20 text-white' : 'bg-white/[0.05] text-[#55556A]'}`}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 📦 Bento Grid for Skill Categories */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    <AnimatePresence mode="popLayout">
                        {filteredCategories.map((category) => {
                            const skills = skillsData.filter(s => s.category === category);
                            const config = categoryConfig[category] || {
                                icon: <Code2 className="w-6 h-6" />,
                                color: 'text-cyan-400',
                                gradient: 'from-cyan-500 to-violet-500',
                                borderColor: 'group-hover:border-cyan-500/40',
                                glow: 'group-hover:shadow-[0_0_40px_rgba(6,182,212,0.18)]'
                            };

                            return (
                                <motion.div
                                    key={category}
                                    layout
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.4 }}
                                    className={`group relative bg-[#111118]/80 backdrop-blur-xl rounded-3xl p-8 border border-white/[0.08] ${config.borderColor} ${config.glow} transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)]`}
                                >
                                    {/* Top Glowing Accent */}
                                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${config.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500`}></div>

                                    <div>
                                        {/* Card Header */}
                                        <div className="flex items-center justify-between gap-4 mb-8">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center ${config.color} group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                                                    {config.icon}
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] group-hover:text-cyan-400 transition-colors">
                                                        {category}
                                                    </h3>
                                                    <span className="text-[10px] font-[family-name:var(--font-mono)] text-[#66667D] uppercase tracking-wider font-bold">
                                                        {skills.length} Technologies
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Skill Chips */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {skills.map((skill) => (
                                                <div
                                                    key={skill.name}
                                                    className="group/chip relative px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all cursor-default flex items-center gap-2"
                                                >
                                                    <span className="text-xs font-[family-name:var(--font-mono)] font-semibold text-[#D0D0E0] group-hover/chip:text-white transition-colors">
                                                        {skill.name}
                                                    </span>
                                                    {skill.hot && (
                                                        <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-[family-name:var(--font-mono)] font-extrabold uppercase">
                                                            ⚡
                                                        </span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bottom Info Bar */}
                                    <div className="pt-5 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-[family-name:var(--font-mono)] text-[#66667D]">
                                        <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Production Ready
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>

                {/* 💻 Code Architecture Banner */}
                <div className="rounded-3xl bg-[#111118]/90 border border-white/[0.08] p-8 lg:p-12 shadow-2xl relative overflow-hidden mb-16">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                        <div className="lg:col-span-6 space-y-4">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-[family-name:var(--font-mono)] font-bold uppercase tracking-wider">
                                <Terminal className="w-3.5 h-3.5" /> Philosophy &amp; Standards
                            </div>
                            <h3 className="text-3xl font-[family-name:var(--font-heading)] font-extrabold text-white leading-tight">
                                Des standards d&apos;ingénierie stricts pour chaque projet.
                            </h3>
                            <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-sm leading-relaxed">
                                Code modulaire, typage TypeScript intégral, sécurité des webhooks par signature HMAC, et optimisation automatique du rendu serveur.
                            </p>
                        </div>
                        <div className="lg:col-span-6">
                            <div className="bg-[#050508] rounded-2xl border border-white/[0.08] p-6 font-[family-name:var(--font-mono)] text-xs text-[#8888A0] space-y-3 shadow-2xl">
                                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                                    <span className="text-[#55556A] font-bold">engineering-stack.config.ts</span>
                                    <span className="text-emerald-400 font-bold">✓ Verified</span>
                                </div>
                                <div className="space-y-1 text-[11px] leading-relaxed">
                                    <p className="text-purple-400"><span className="text-cyan-400">export const</span> engineeringStack = &#123;</p>
                                    <p className="pl-4 text-[#8888A0]">frontend: <span className="text-emerald-300">[&apos;Next.js 16&apos;, &apos;React 19&apos;, &apos;TypeScript&apos;]</span>,</p>
                                    <p className="pl-4 text-[#8888A0]">architecture: <span className="text-amber-300">&apos;Clean Architecture &amp; Multi-Tenant&apos;</span>,</p>
                                    <p className="pl-4 text-[#8888A0]">security: <span className="text-rose-300">&apos;HMAC SHA256 + AES-256 Encryption&apos;</span>,</p>
                                    <p className="pl-4 text-[#8888A0]">performance: <span className="text-cyan-300">&apos;Core Web Vitals 98/100 · Puppeteer SEO&apos;</span></p>
                                    <p className="text-purple-400">&#125;;</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Key Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-[#111118]/40 border border-white/[0.06]">
                    {[
                        { label: 'Projets Livrés', val: '7+' },
                        { label: 'Années d\'Expérience', val: '3+' },
                        { label: 'Performance Lighthouse', val: '98/100' },
                        { label: 'Codebase Type-Safe', val: '100%' }
                    ].map(stat => (
                        <div key={stat.label} className="text-center space-y-1">
                            <span className="block text-3xl md:text-4xl font-[family-name:var(--font-heading)] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
                                {stat.val}
                            </span>
                            <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#66667D] font-bold">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
