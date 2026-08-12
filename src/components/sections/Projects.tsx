'use client';

import React, { useState } from 'react';
import { projectsData, projectCategories, Project } from '@/lib/projects-data';
import { ArrowUpRight, ExternalLink, Github, X, Sparkles, Monitor, Trophy, Code2, Globe, Cpu, ShoppingCart, Tv, Server, Eye, Zap, Layers, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categoryIcons: Record<string, React.ReactNode> = {
    saas: <Server className="w-5 h-5" />,
    ecommerce: <ShoppingCart className="w-5 h-5" />,
    vitrine: <Globe className="w-5 h-5" />,
    iot: <Cpu className="w-5 h-5" />,
    streaming: <Tv className="w-5 h-5" />,
};

const categoryGradients: Record<string, string> = {
    saas: 'from-violet-600/30 via-indigo-600/20 to-blue-700/30',
    ecommerce: 'from-amber-500/30 via-orange-500/20 to-rose-600/30',
    vitrine: 'from-emerald-500/30 via-teal-500/20 to-cyan-600/30',
    iot: 'from-sky-500/30 via-blue-600/20 to-indigo-700/30',
    streaming: 'from-fuchsia-500/30 via-purple-600/20 to-violet-700/30',
};

/* ── Premium Browser Frame (Real Screenshots & iFrame Viewport) ── */
const BrowserFrame: React.FC<{ url?: string; title: string; category: string; image?: string }> = ({ url, title, category, image }) => {
    const [loaded, setLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0.35);

    React.useEffect(() => {
        const updateScale = () => {
            if (containerRef.current) {
                const width = containerRef.current.clientWidth;
                if (width > 0) {
                    setScale(width / 1280);
                }
            }
        };
        updateScale();
        const observer = new ResizeObserver(updateScale);
        if (containerRef.current) {
            observer.observe(containerRef.current);
        }
        return () => observer.disconnect();
    }, []);

    const domain = (() => {
        if (!url) return `${title.toLowerCase().replace(/[^a-z0-9]/g, '')}.app`;
        try { return new URL(url).hostname; } catch { return url; }
    })();

    return (
        <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-[#050508] shadow-[0_10px_30px_rgba(0,0,0,0.6)] group-hover:border-cyan-500/40 transition-all duration-500">
            {/* Browser Chrome Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#111118] border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F43F5E]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-white/[0.03] rounded-lg border border-white/[0.06] text-[10px] font-[family-name:var(--font-mono)] text-[#8888A0] max-w-[220px] truncate">
                    <Globe className="w-3 h-3 text-cyan-400 shrink-0" />
                    <span className="truncate">{domain}</span>
                </div>
                <div className="w-10"></div>
            </div>

            {/* Viewport: Real Image, iFrame or Tech Architecture Frame */}
            <div ref={containerRef} className="relative w-full aspect-[16/10] overflow-hidden bg-[#0A0A0F]">
                {image ? (
                    <img
                        src={image}
                        alt={`Aperçu de ${title}`}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                    />
                ) : url && !hasError ? (
                    <>
                        {!loaded && (
                            <div className="absolute inset-0 z-10 bg-[#0A0A0F] flex items-center justify-center">
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                                    <span className="text-[9px] font-[family-name:var(--font-mono)] text-[#55556A] uppercase tracking-widest font-bold">Chargement live...</span>
                                </div>
                            </div>
                        )}
                        <div 
                            className="absolute top-0 left-0 w-[1280px] h-[800px] origin-top-left pointer-events-none"
                            style={{ transform: `scale(${scale})` }}
                        >
                            <iframe
                                src={url}
                                title={`Aperçu de ${title}`}
                                className="w-full h-full border-0 bg-white"
                                loading="lazy"
                                sandbox="allow-scripts allow-same-origin"
                                onLoad={() => setLoaded(true)}
                                onError={() => setHasError(true)}
                            />
                        </div>
                    </>
                ) : (
                    /* Pure Tech Code / Architecture Frame */
                    <div className={`w-full h-full bg-gradient-to-br ${categoryGradients[category] || 'from-zinc-800 to-zinc-950'} p-6 flex flex-col justify-between relative overflow-hidden font-[family-name:var(--font-mono)] text-xs text-[#8888A0]`}>
                        <div className="absolute -right-6 -bottom-6 opacity-10 text-white pointer-events-none">
                            {categoryIcons[category] || <Code2 className="w-36 h-36" />}
                        </div>
                        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                            <span className="text-cyan-400 text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
                                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                                {title}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase">
                                Production Ready
                            </span>
                        </div>
                        <div className="space-y-1.5 text-[10px] text-white/80 z-10">
                            <p className="text-emerald-400">⚡ status: 200 OK · latency: 42ms</p>
                            <p className="text-[#8888A0]">→ backend: <span className="text-cyan-300">Clean Architecture / REST API</span></p>
                            <p className="text-[#8888A0]">→ database: <span className="text-violet-300">PostgreSQL + Redis Cache</span></p>
                        </div>
                        <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[9px] text-[#55556A]">
                            <span>https://{domain}</span>
                            <span className="text-cyan-400 font-bold">100% Uptime</span>
                        </div>
                    </div>
                )}
                {/* Interaction blocker overlay */}
                <div className="absolute inset-0 z-20"></div>
            </div>
        </div>
    );
};

const Projects: React.FC = () => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [previewMode, setPreviewMode] = useState(false);
    const [activeFilter, setActiveFilter] = useState('all');

    const handleCloseModal = () => {
        setSelectedProject(null);
        setPreviewMode(false);
    };

    const flagshipProject = projectsData.find(p => p.title === 'Bëgg Lire') || projectsData[0];

    const filteredProjects = activeFilter === 'all'
        ? projectsData
        : projectsData.filter(p => p.category === activeFilter);

    return (
        <section id="projects" className="py-32 px-6 lg:px-12 relative bg-[#050508] overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-gradient-to-br from-violet-600/15 via-purple-500/10 to-transparent rounded-full blur-[160px] pointer-events-none aurora-blob-1"></div>
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-cyan-500/15 via-teal-500/10 to-transparent rounded-full blur-[160px] pointer-events-none aurora-blob-2"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="w-full mb-16 flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111118] border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)] mb-6">
                        <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                        <span className="text-xs font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold">
                            Réalisations D&apos;Ingénierie &amp; SaaS
                        </span>
                    </div>

                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] leading-[1.05] tracking-tight mb-6 max-w-4xl">
                        Des Projets <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
                            Inspirants &amp; Performants.
                        </span>
                    </h2>

                    <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-lg max-w-2xl leading-relaxed mb-10">
                        Applications SaaS multi-tenant, plateformes streaming HLS, e-commerce C2C &amp; sites vitrines d&apos;urgence à forte conversion.
                    </p>

                    {/* Filter Pills Bar */}
                    <div className="inline-flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#111118]/80 backdrop-blur-xl border border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                        {projectCategories.map((cat) => {
                            const isActive = activeFilter === cat.key;
                            const count = cat.key === 'all' 
                                ? projectsData.length 
                                : projectsData.filter(p => p.category === cat.key).length;
                            return (
                                <button
                                    key={cat.key}
                                    onClick={() => setActiveFilter(cat.key)}
                                    className={`px-5 py-2.5 rounded-xl text-xs font-[family-name:var(--font-heading)] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20 scale-105'
                                            : 'text-[#8888A0] hover:text-white hover:bg-white/[0.04]'
                                    }`}
                                >
                                    <span>{cat.label}</span>
                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-[family-name:var(--font-mono)] ${isActive ? 'bg-white/20 text-white' : 'bg-white/[0.05] text-[#55556A]'}`}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 🌟 Spotlight Flagship Card — Bëgg Lire (Shown when 'all' or 'ecommerce' filter is active) */}
                {flagshipProject && (activeFilter === 'all' || activeFilter === 'ecommerce') && (
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-12 group bg-gradient-to-br from-[#111118] via-[#111118]/90 to-[#181824] rounded-3xl p-8 lg:p-12 border border-cyan-500/30 shadow-[0_0_40px_rgba(6,182,212,0.12)] hover:border-cyan-400/60 hover:shadow-[0_0_60px_rgba(6,182,212,0.2)] transition-all duration-500 relative overflow-hidden"
                    >
                        {/* Top Flagship Badge */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-[family-name:var(--font-mono)] font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                                <Zap className="w-3.5 h-3.5 fill-cyan-400" />
                                Projet Phare · Marketplace Littéraire C2C &amp; E-Commerce
                            </div>
                            <div className="flex items-center gap-2 text-xs font-[family-name:var(--font-mono)] text-[#8888A0]">
                                <Layers className="w-4 h-4 text-violet-400" />
                                Laravel 12 API · React 19 · Mobile Money PayTech
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            {/* Left Text Content */}
                            <div className="lg:col-span-6 space-y-6">
                                <h3 className="text-3xl sm:text-5xl font-[family-name:var(--font-heading)] font-extrabold text-white leading-tight">
                                    {flagshipProject.title}
                                </h3>
                                <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-base leading-relaxed">
                                    {flagshipProject.longDescription}
                                </p>

                                {/* Highlights Chips */}
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {flagshipProject.highlights?.map((h) => (
                                        <span key={h} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-[family-name:var(--font-mono)] font-bold">
                                            <Trophy className="w-3.5 h-3.5 text-amber-400" />
                                            {h}
                                        </span>
                                    ))}
                                </div>

                                {/* Tech Stack Pills */}
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {flagshipProject.technologies.map((tech) => (
                                        <span key={tech} className="px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-[family-name:var(--font-mono)] font-bold text-[#8888A0]">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Action Buttons */}
                                <div className="pt-4 flex flex-wrap items-center gap-4">
                                    <button
                                        onClick={() => setSelectedProject(flagshipProject)}
                                        className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center gap-3"
                                    >
                                        <Eye className="w-4 h-4" />
                                        Fiche Technique Complète
                                    </button>
                                    {flagshipProject.liveUrl && (
                                        <a
                                            href={flagshipProject.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-6 py-4 rounded-xl glass-dark border-glow text-white font-[family-name:var(--font-heading)] font-bold text-sm hover:bg-white/[0.06] active:scale-95 transition-all flex items-center gap-2"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            Visiter begglire.com
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Right Column: Live Browser Preview & Terminal Telemetry */}
                            <div className="lg:col-span-6 space-y-4">
                                <div className="group-hover:scale-[1.02] transition-transform duration-500">
                                    <BrowserFrame url={flagshipProject.liveUrl} title={flagshipProject.title} category={flagshipProject.category} image={flagshipProject.image} />
                                </div>
                                <div className="bg-[#050508] rounded-2xl border border-cyan-500/30 p-5 shadow-2xl space-y-3 font-[family-name:var(--font-mono)] text-xs text-[#8888A0]">
                                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                        </div>
                                        <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">begglire-core.service</span>
                                    </div>
                                    <div className="space-y-1.5 text-[11px]">
                                        <p className="text-emerald-400">⚡ [INIT] Laravel 12 REST API + React 19 Ecosystem</p>
                                        <p className="text-[#8888A0]">→ 115+ API Endpoints (Sanctum / OAuth): <span className="text-cyan-300">ACTIVE</span></p>
                                        <p className="text-[#8888A0]">→ Marketplace C2C Engine: <span className="text-emerald-400">RUNNING</span></p>
                                        <p className="text-[#8888A0]">→ Mobile Money Payment (PayTech): <span className="text-violet-400">OPERATIONAL</span></p>
                                    </div>
                                    <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px]">
                                        <span className="text-amber-400">★ Panier Mixte &amp; Espace Média Actif</span>
                                        <span className="text-emerald-400 flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                            100% Operational
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 📦 Bento Grid for Secondary Projects */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.filter(p => p.title !== 'Bëgg Lire').map((project) => {
                            const hasLive = !!project.liveUrl;

                            return (
                                <motion.div
                                    key={project.title}
                                    layout
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.4, ease: 'easeOut' }}
                                    onClick={() => setSelectedProject(project)}
                                    className="group cursor-pointer"
                                >
                                    <div className="bg-[#111118]/80 backdrop-blur-xl rounded-3xl p-5 border border-white/[0.08] hover:border-cyan-500/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between h-full">
                                        <div>
                                            {/* Browser Preview Frame */}
                                            <div className="mb-6 group-hover:scale-[1.02] transition-transform duration-500">
                                                <BrowserFrame url={project.liveUrl} title={project.title} category={project.category} image={project.image} />
                                            </div>

                                            {/* Category & Live Badge */}
                                            <div className="flex items-center justify-between gap-2 mb-4 px-1">
                                                <span className="px-3 py-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#8888A0] uppercase tracking-wider flex items-center gap-1.5">
                                                    {categoryIcons[project.category]}
                                                    {project.category}
                                                </span>
                                                {hasLive && (
                                                    <span className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-[family-name:var(--font-mono)] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></span>
                                                        Live
                                                    </span>
                                                )}
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-2xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] mb-3 group-hover:text-cyan-400 transition-colors leading-tight px-1">
                                                {project.title}
                                            </h3>

                                            {/* Short Description */}
                                            <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-sm leading-relaxed mb-6 line-clamp-2 px-1">
                                                {project.description}
                                            </p>

                                            {/* Highlight Trophy Chips */}
                                            {project.highlights && project.highlights.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-6 px-1">
                                                    {project.highlights.map((h) => (
                                                        <span key={h} className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-[family-name:var(--font-mono)] font-bold text-amber-300 bg-amber-500/10 rounded-xl border border-amber-500/20">
                                                            <Trophy className="w-3 h-3 text-amber-400" />
                                                            {h}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        {/* Tech Stack Chips Bottom */}
                                        <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between px-1">
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.technologies.slice(0, 3).map((tech) => (
                                                    <span key={tech} className="px-2.5 py-1 text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#55556A] bg-white/[0.03] rounded-lg border border-white/[0.06]">
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.technologies.length > 3 && (
                                                    <span className="px-2.5 py-1 text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#55556A] bg-white/[0.03] rounded-lg border border-white/[0.06]">
                                                        +{project.technologies.length - 3}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#8888A0] group-hover:text-cyan-400 group-hover:border-cyan-500/40 transition-all">
                                                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* 🔍 Fullscreen Inspection Modal */}
            {selectedProject && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-fade-in" onClick={handleCloseModal}>
                    <div className="absolute inset-0 bg-black/85 backdrop-blur-md"></div>
                    <div className="relative w-full max-w-5xl bg-[#111118] border border-white/[0.08] rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.8)] flex flex-col max-h-[90vh] animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                        
                        {/* Header Viewport */}
                        <div className={`relative w-full overflow-hidden shrink-0 transition-all duration-700 ${previewMode ? 'h-[65vh]' : 'h-72 md:h-80'}`}>
                            {previewMode && selectedProject.liveUrl ? (
                                <div className="w-full h-full bg-[#111118] relative">
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
                                    </div>
                                    <iframe src={selectedProject.liveUrl} className="relative z-10 w-full h-full border-0 bg-white" title={`Preview of ${selectedProject.title}`} loading="lazy" />
                                </div>
                            ) : selectedProject.image ? (
                                <div className="absolute inset-0 overflow-hidden bg-[#0A0A0F]">
                                    <img src={selectedProject.image} alt={`Aperçu de ${selectedProject.title}`} className="w-full h-full object-cover object-top" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-[#111118]/40 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full z-10">
                                        <span className="px-3 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 text-[10px] font-[family-name:var(--font-mono)] font-bold uppercase tracking-widest border border-cyan-500/30 mb-3 inline-block backdrop-blur-md">
                                            {selectedProject.category}
                                        </span>
                                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5]">
                                            {selectedProject.title}
                                        </h2>
                                    </div>
                                </div>
                            ) : (
                                <div className={`absolute inset-0 bg-gradient-to-br ${categoryGradients[selectedProject.category] || 'from-zinc-700 to-zinc-900'} flex flex-col justify-between p-8 md:p-10`}>
                                    <div className="flex items-center justify-between">
                                        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                                            {categoryIcons[selectedProject.category] || <Code2 className="w-8 h-8" />}
                                        </div>
                                        <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-[family-name:var(--font-mono)] font-bold text-white uppercase tracking-widest">
                                            {selectedProject.category}
                                        </span>
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5]">
                                            {selectedProject.title}
                                        </h2>
                                        <p className="text-white/70 font-[family-name:var(--font-mono)] text-xs font-bold">
                                            Architecture &amp; Implémentation Full-Stack
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Controls */}
                            <div className="absolute top-6 right-6 flex items-center gap-3 z-30">
                                {!previewMode && selectedProject.liveUrl && (
                                    <button onClick={(e) => { e.stopPropagation(); setPreviewMode(true); }} className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold text-sm tracking-wide shadow-xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
                                        <Monitor className="w-4 h-4" />
                                        Tester en direct (iFrame)
                                    </button>
                                )}
                                {previewMode && (
                                    <button onClick={(e) => { e.stopPropagation(); setPreviewMode(false); }} className="px-5 py-3 rounded-xl glass-dark border border-white/20 text-white font-[family-name:var(--font-heading)] font-bold text-sm shadow-xl flex items-center gap-2">
                                        <X className="w-4 h-4" />
                                        Fermer l&apos;aperçu
                                    </button>
                                )}
                                <button onClick={handleCloseModal} className="w-12 h-12 rounded-xl glass-dark border-glow flex items-center justify-center text-[#8888A0] hover:text-white transition-all hover:rotate-90">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8 md:p-12 overflow-y-auto flex-1 bg-[#111118]">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                <div className="lg:col-span-2 space-y-8">
                                    {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.highlights.map(h => (
                                                <span key={h} className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-300 font-[family-name:var(--font-mono)] font-bold text-xs rounded-xl border border-amber-500/20">
                                                    <Trophy className="w-3.5 h-3.5 text-amber-400" />{h}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.technologies.map(tech => (
                                            <span key={tech} className="px-4 py-2 bg-white/[0.04] text-[#8888A0] font-[family-name:var(--font-mono)] text-xs font-bold rounded-xl border border-white/[0.06]">{tech}</span>
                                        ))}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-[family-name:var(--font-heading)] font-bold text-[#F0F0F5] mb-4 flex items-center gap-3">
                                            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
                                            Présentation du Projet
                                        </h3>
                                        <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-base leading-relaxed">{selectedProject.description}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-[family-name:var(--font-heading)] font-bold text-[#F0F0F5] mb-4 flex items-center gap-3">
                                            <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.8)]"></span>
                                            Architecture &amp; Implémentation
                                        </h3>
                                        <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-base leading-relaxed whitespace-pre-wrap">{selectedProject.longDescription}</p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex flex-col gap-3">
                                        {selectedProject.liveUrl && (
                                            <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="w-full py-4 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold rounded-xl text-center transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-cyan-500/20 active:scale-95">
                                                <ExternalLink className="w-5 h-5" />Visiter le Site Officiel
                                            </a>
                                        )}
                                        {selectedProject.githubUrl && (
                                            <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="w-full py-4 glass-dark border-glow text-white font-[family-name:var(--font-heading)] font-bold rounded-xl text-center transition-all flex items-center justify-center gap-3 active:scale-95">
                                                <Github className="w-5 h-5" />Code Source GitHub
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
