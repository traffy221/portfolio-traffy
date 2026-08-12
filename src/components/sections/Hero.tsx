'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Sparkles, Terminal, ShieldCheck, Zap, Layers, Code2, Globe, Cpu, Database, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
    { label: 'Projets Livrés en Production', value: '7+' },
    { label: 'Diplôme de Spécialisation', value: 'Master GL' },
    { label: 'Impact & SEO Local', value: 'Top 1 Google' },
];

const Hero: React.FC = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 lg:px-12 relative bg-[#050508] overflow-hidden">
            {/* Animated Background Aurora Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] bg-gradient-to-br from-cyan-500/20 via-teal-500/10 to-transparent rounded-full blur-[160px] pointer-events-none aurora-blob-1"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-tl from-violet-600/20 via-purple-500/10 to-transparent rounded-full blur-[160px] pointer-events-none aurora-blob-2"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/[0.03] rounded-full blur-[140px] pointer-events-none"></div>

            {/* Code Snippet Background Watermarks */}
            <div className="absolute top-24 left-8 text-[11px] font-[family-name:var(--font-mono)] text-white/[0.04] select-none pointer-events-none hidden xl:block leading-relaxed">
                <p className="text-cyan-400/20">&lt;script&gt;</p>
                <p>&nbsp;&nbsp;const engineer = &apos;Papa Daouda NDIAYE&apos;;</p>
                <p>&nbsp;&nbsp;const stack = [&apos;Next.js 16&apos;, &apos;Laravel 12&apos;, &apos;SaaS&apos;];</p>
                <p>&nbsp;&nbsp;return &apos;Clean Architecture &amp; High Perf&apos;;</p>
                <p className="text-cyan-400/20">&lt;/script&gt;</p>
            </div>

            <div className="absolute top-32 right-12 text-[11px] font-[family-name:var(--font-mono)] text-violet-400/[0.05] select-none pointer-events-none hidden xl:block leading-relaxed">
                <p>async function initProduction() &#123;</p>
                <p>&nbsp;&nbsp;await deploySaaS(&apos;begglire-core&apos;);</p>
                <p>&nbsp;&nbsp;return &#123; status: 200, uptime: &apos;100%&apos; &#125;;</p>
                <p>&#125;</p>
            </div>

            {/* Main Content Layout */}
            <div className={`w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto relative z-10 transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                
                {/* Left Column: Title, Subtitle, CTAs */}
                <div className="lg:col-span-7 text-left space-y-8">
                    
                    {/* Status Badge */}
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#111118]/90 backdrop-blur-xl border border-cyan-500/25 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse"></span>
                        <span className="text-xs font-[family-name:var(--font-mono)] font-bold text-[#D0D0E0] uppercase tracking-widest">
                            Disponible pour nouveaux projets &amp; missions
                        </span>
                    </div>

                    {/* Main Headline */}
                    <div className="space-y-2">
                        <h1 className="text-5xl sm:text-7xl md:text-8xl font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-[#F0F0F5] leading-[1.02]">
                            Développeur
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400 drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]">
                                Full-Stack
                            </span>
                        </h1>
                        <p className="text-2xl sm:text-3xl font-[family-name:var(--font-heading)] font-semibold text-[#8888A0] tracking-tight pt-1">
                            Papa Daouda NDIAYE
                        </p>
                    </div>

                    {/* Subtitle & Value Proposition */}
                    <p className="text-base sm:text-lg text-[#8888A0] font-[family-name:var(--font-body)] max-w-xl leading-relaxed">
                        Spécialiste en architectures <span className="text-cyan-400 font-semibold">SaaS Multi-tenant</span>, applications <span className="text-violet-400 font-semibold">Next.js 16 &amp; React 19</span> et backends <span className="text-white font-semibold">Laravel 12 / Node.js</span> haute performance.
                    </p>

                    {/* Dual Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                            onClick={scrollToProjects}
                            className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                        >
                            <span>Explorer mes réalisations</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <button
                            onClick={scrollToContact}
                            className="px-7 py-4 rounded-2xl bg-[#111118] border border-white/[0.1] text-white font-[family-name:var(--font-heading)] font-bold text-sm hover:border-cyan-500/40 hover:bg-white/[0.04] active:scale-95 transition-all flex items-center gap-2"
                        >
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                            <span>Lancer un projet</span>
                        </button>

                        <a
                            href="/cv.pdf"
                            download
                            className="px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-[#8888A0] hover:text-white hover:border-white/20 font-[family-name:var(--font-mono)] font-semibold text-xs transition-all flex items-center gap-2"
                        >
                            <span>CV (PDF)</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                        </a>
                    </div>
                </div>

                {/* Right Column: Floating Tilted Glass Tech Stack Cards */}
                <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center min-h-[460px]">
                    
                    {/* Spotlight Card: Bëgg Lire Flagship Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30, rotate: -2 }}
                        animate={{ opacity: 1, y: 0, rotate: -2 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-[320px] sm:w-[360px] bg-[#111118]/95 backdrop-blur-2xl rounded-3xl p-6 border border-cyan-400/40 shadow-[0_0_40px_rgba(6,182,212,0.2)] hover:border-cyan-400/70 hover:shadow-[0_0_55px_rgba(6,182,212,0.3)] transition-all duration-500 z-20 group"
                    >
                        {/* Terminal Screen Header */}
                        <div className="w-full bg-[#050508] rounded-2xl border border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden relative mb-5 shadow-2xl font-[family-name:var(--font-mono)]">
                            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 mb-3">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                </div>
                                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">begglire.service</span>
                            </div>
                            <div className="space-y-1.5 text-[10px] leading-relaxed">
                                <p className="text-emerald-400">⚡ API Laravel 12 + React 19 Ecosystem</p>
                                <p className="text-[#8888A0]">→ 115+ API Endpoints (Sanctum / OAuth)</p>
                                <p className="text-cyan-300">★ Marketplace C2C + Mobile Money</p>
                            </div>
                            <div className="w-full h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-500 rounded-full mt-3"></div>
                        </div>

                        <div className="flex items-center justify-between mb-2">
                            <h4 className="text-base font-[family-name:var(--font-heading)] font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                                Bëgg Lire Marketplace
                            </h4>
                            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-[family-name:var(--font-mono)] font-bold">
                                Phare
                            </span>
                        </div>

                        <p className="text-xs font-[family-name:var(--font-body)] text-[#8888A0] leading-relaxed line-clamp-2">
                            Plateforme littéraire C2C avec 115+ endpoints API REST, paiement Mobile Money PayTech et pré-rendu SEO Puppeteer.
                        </p>
                    </motion.div>

                    {/* Top Floating Stack Card: Frontend */}
                    <motion.div
                        initial={{ opacity: 0, y: -20, rotate: 4 }}
                        animate={{ opacity: 1, y: 0, rotate: 4 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="absolute -top-4 right-0 sm:right-2 w-[220px] sm:w-[240px] bg-[#111118]/90 backdrop-blur-2xl rounded-3xl p-4 border border-cyan-400/30 shadow-[0_0_30px_rgba(6,182,212,0.18)] hover:border-cyan-400/60 transition-all duration-500 z-30"
                    >
                        <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-cyan-400 font-bold block mb-2.5">
                            Frontend Stack
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { name: 'Next.js 16', color: 'text-white' },
                                { name: 'React 19', color: 'text-cyan-400' },
                                { name: 'TS', color: 'text-blue-400' },
                                { name: 'Tailwind', color: 'text-teal-300' },
                                { name: 'GSAP', color: 'text-emerald-400' },
                                { name: 'Framer', color: 'text-violet-400' },
                            ].map((tech) => (
                                <div key={tech.name} className="h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#F0F0F5]">
                                    <span className={tech.color}>{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Bottom Floating Stack Card: Backend & Cloud */}
                    <motion.div
                        initial={{ opacity: 0, y: 30, rotate: 6 }}
                        animate={{ opacity: 1, y: 0, rotate: 6 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="absolute -bottom-6 right-2 sm:right-6 w-[230px] sm:w-[250px] bg-[#111118]/90 backdrop-blur-2xl rounded-3xl p-4 border border-violet-500/40 shadow-[0_0_35px_rgba(139,92,246,0.2)] hover:border-violet-400/70 transition-all duration-500 z-10"
                    >
                        <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-violet-400 font-bold block mb-2.5">
                            Backend &amp; Infrastructure
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { name: 'Node.js', color: 'text-emerald-400' },
                                { name: 'Laravel 12', color: 'text-rose-400' },
                                { name: 'Postgres', color: 'text-cyan-400' },
                                { name: 'Supabase', color: 'text-emerald-300' },
                                { name: 'Redis', color: 'text-rose-500' },
                                { name: 'Docker', color: 'text-blue-400' },
                            ].map((tech) => (
                                <div key={tech.name} className="h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#F0F0F5]">
                                    <span className={tech.color}>{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Floating Metrics Banner Across Bottom */}
            <div className="w-full max-w-6xl mx-auto mt-14 relative z-20">
                <div className="bg-[#111118]/80 backdrop-blur-2xl rounded-3xl border border-white/[0.08] p-6 lg:p-8 shadow-[0_15px_50px_rgba(0,0,0,0.6)]">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
                        {stats.map((stat) => (
                            <div key={stat.label} className="pt-4 md:pt-0 first:pt-0 space-y-1">
                                <span className="block text-3xl sm:text-4xl font-[family-name:var(--font-heading)] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
                                    {stat.value}
                                </span>
                                <span className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#66667D] font-bold block">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
