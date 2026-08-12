'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Code2, FolderGit2, Cpu, Send, Sparkles, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { label: 'Accueil', href: '#', icon: <Home className="w-3.5 h-3.5" /> },
    { label: 'Services', href: '#services', icon: <Code2 className="w-3.5 h-3.5" /> },
    { label: 'Projets', href: '#projects', icon: <FolderGit2 className="w-3.5 h-3.5" /> },
    { label: 'Compétences', href: '#skills', icon: <Cpu className="w-3.5 h-3.5" /> },
    { label: 'Contact', href: '#contact', icon: <Send className="w-3.5 h-3.5" /> },
];

const Header: React.FC = () => {
    const [activeSection, setActiveSection] = useState('Accueil');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);

            const sections = navLinks.map(l => l.href.replace('#', '')).filter(Boolean);
            const scrollPosition = window.scrollY + 220;

            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        const link = navLinks.find(l => l.href === `#${section}`);
                        if (link) setActiveSection(link.label);
                        break;
                    }
                }
            }
            if (window.scrollY < 120) {
                setActiveSection('Accueil');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Desktop Navigation — Floating Glass Pill Navbar */}
            <header className="fixed top-6 left-0 right-0 z-[100] hidden md:flex justify-center px-6 pointer-events-none">
                <div className="pointer-events-auto inline-flex items-center gap-6 px-4 py-2 rounded-2xl bg-[#111118]/85 backdrop-blur-2xl border border-white/[0.08] shadow-[0_15px_40px_rgba(0,0,0,0.6)] transition-all duration-500 hover:border-white/[0.15]">
                    
                    {/* Logo & Online Status Pill */}
                    <a href="#" className="flex items-center gap-2.5 group">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-400 to-violet-500 flex items-center justify-center text-white font-[family-name:var(--font-heading)] font-extrabold text-xs shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                            PN
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-[family-name:var(--font-heading)] font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                                Papa Daouda
                            </span>
                            <span className="text-[9px] font-[family-name:var(--font-mono)] text-emerald-400 font-bold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                Available
                            </span>
                        </div>
                    </a>

                    {/* Divider */}
                    <div className="w-px h-5 bg-white/[0.08]"></div>

                    {/* Nav Links with active section indicator */}
                    <nav className="flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.label;
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setActiveSection(link.label)}
                                    className={`relative px-4 py-2 rounded-xl text-xs font-[family-name:var(--font-heading)] font-bold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                                        isActive
                                            ? 'text-white bg-gradient-to-r from-cyan-500/20 via-teal-500/10 to-violet-500/20 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                                            : 'text-[#8888A0] hover:text-white hover:bg-white/[0.04]'
                                    }`}
                                >
                                    <span className={isActive ? 'text-cyan-400' : 'text-[#55556A]'}>
                                        {link.icon}
                                    </span>
                                    <span>{link.label}</span>
                                </a>
                            );
                        })}
                    </nav>

                    {/* Divider */}
                    <div className="w-px h-5 bg-white/[0.08]"></div>

                    {/* CTA Contact Button */}
                    <a
                        href="#contact"
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Me Contacter</span>
                    </a>
                </div>
            </header>

            {/* Mobile Header Bar */}
            <header className={`md:hidden fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
                isScrolled ? 'bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-white/[0.06] py-3.5' : 'bg-transparent py-5'
            }`}>
                <div className="flex items-center justify-between px-6">
                    <a href="#" className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-400 to-violet-500 flex items-center justify-center text-white font-[family-name:var(--font-heading)] font-extrabold text-xs shadow-lg shadow-cyan-500/20">
                            PN
                        </div>
                        <span className="text-sm font-[family-name:var(--font-heading)] font-bold text-white tracking-wide">
                            Papa Daouda
                        </span>
                    </a>

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#111118] border border-white/[0.08] text-[#F0F0F5] hover:text-cyan-400 transition-colors"
                        aria-label="Menu"
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Animated Drawer Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="absolute top-full left-0 right-0 bg-[#111118]/98 backdrop-blur-2xl border-b border-white/[0.08] p-6 shadow-2xl space-y-6"
                        >
                            <nav className="flex flex-col gap-2">
                                {navLinks.map((link) => {
                                    const isActive = activeSection === link.label;
                                    return (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            onClick={() => {
                                                setActiveSection(link.label);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className={`p-4 rounded-2xl text-sm font-[family-name:var(--font-heading)] font-bold transition-all flex items-center gap-3 ${
                                                isActive
                                                    ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white border border-cyan-500/30'
                                                    : 'bg-white/[0.02] border border-white/[0.04] text-[#8888A0]'
                                            }`}
                                        >
                                            <span className={isActive ? 'text-cyan-400' : 'text-[#55556A]'}>
                                                {link.icon}
                                            </span>
                                            <span>{link.label}</span>
                                        </a>
                                    );
                                })}
                            </nav>

                            {/* Mobile Drawer Quick Contact Actions */}
                            <div className="pt-4 border-t border-white/[0.06] space-y-3">
                                <a
                                    href="#contact"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    <span>Me Contacter</span>
                                </a>

                                <div className="flex items-center justify-center gap-4 pt-2">
                                    <a
                                        href="https://wa.me/221777443392"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-emerald-400"
                                    >
                                        <MessageSquare className="w-4 h-4" />
                                    </a>
                                    <a
                                        href="mailto:daouda.papan@gmail.com"
                                        className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-cyan-400"
                                    >
                                        <Mail className="w-4 h-4" />
                                    </a>
                                    <a
                                        href="https://github.com/traffy221"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white"
                                    >
                                        <Github className="w-4 h-4" />
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-violet-400"
                                    >
                                        <Linkedin className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    );
};

export default Header;
