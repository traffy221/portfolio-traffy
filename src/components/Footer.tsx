'use client';

import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-20 px-6 bg-[#050508] border-t border-white/[0.04] relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="lg:col-span-2">
                        <div className="text-2xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] mb-6 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center text-xs text-white shadow-lg shadow-cyan-500/20">PN</div>
                            PAPA DAOUDA <span className="text-[#2A2A3A]">NDIAYE</span>
                        </div>
                        <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-sm leading-relaxed max-w-sm mb-6">
                            Développeur Full-Stack spécialisé en Next.js, Node.js et SaaS. Conception d&apos;architectures multi-tenant scalables et d&apos;expériences utilisateurs performantes.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { lang: 'Français', level: 'Bilingue' },
                                { lang: 'Wolof', level: 'Maternelle' },
                                { lang: 'Anglais', level: 'Intermédiaire' },
                            ].map((l) => (
                                <span key={l.lang} className="px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-lg text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#55556A]">
                                    {l.lang} · {l.level}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.3em] text-cyan-400 mb-8 font-bold glow-text-cyan">Navigation</h4>
                        <nav className="flex flex-col gap-4">
                            {['Services', 'Projects', 'Skills', 'Contact'].map((item) => (
                                <a key={item} href={`#${item.toLowerCase()}`} className="text-[#55556A] hover:text-cyan-400 transition-colors text-sm font-[family-name:var(--font-body)] font-bold">{item}</a>
                            ))}
                        </nav>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.3em] text-cyan-400 mb-8 font-bold glow-text-cyan">Connect</h4>
                        <div className="flex gap-4 mb-8">
                            {[
                                { icon: <Github className="w-5 h-5" />, href: 'https://github.com/traffy221' },
                                { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/' },
                                { icon: <Mail className="w-5 h-5" />, href: 'mailto:daouda.papan@gmail.com' }
                            ].map((social, i) => (
                                <a key={i} href={social.href} target={social.href.startsWith('http') ? '_blank' : undefined} rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="w-12 h-12 rounded-xl glass-dark border-glow flex items-center justify-center text-[#55556A] hover:text-cyan-400 transition-all duration-300">
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                        <h4 className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.3em] text-cyan-400 mb-4 font-bold">Intérêts</h4>
                        <div className="flex flex-wrap gap-2">
                            {['Blog Teranga Blues', 'Gaming', 'Entrepreneuriat'].map((interest) => (
                                <span key={interest} className="px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-lg text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#55556A]">{interest}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[#3A3A4A] font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest font-bold">
                        © {currentYear} PAPA DAOUDA NDIAYE — DÉVELOPPEUR FULL-STACK
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-[#3A3A4A] font-[family-name:var(--font-mono)] text-[10px] tracking-widest font-bold">BUILT WITH NEXT.JS</span>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
