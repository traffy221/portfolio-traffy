'use client';

import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-20 px-6 bg-[#FAFAF9] border-t border-stone-200 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Meta */}
                    <div className="lg:col-span-2">
                        <div className="text-2xl font-heading font-extrabold text-zinc-800 mb-6 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white border border-rose-100 flex items-center justify-center text-xs text-rose-500 shadow-sm">PN</div>
                            PAPA DAOUDA <span className="text-zinc-800/20">NDIAYE</span>
                        </div>
                        <p className="text-zinc-500 font-body text-sm leading-relaxed max-w-sm">
                            Architecte de solutions digitales scalables. Expert en conception de systèmes performants et expériences utilisateurs immersives.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div>
                        <h4 className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-rose-400 mb-8 font-bold">Navigation</h4>
                        <nav className="flex flex-col gap-4">
                            {['Services', 'Projects', 'Experience', 'Contact'].map((item) => (
                                <a key={item} href={`#${item.toLowerCase()}`} className="text-zinc-500 hover:text-amber-500 transition-colors text-sm font-body font-bold">
                                    {item}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-rose-400 mb-8 font-bold">Connect</h4>
                        <div className="flex gap-4">
                            {[
                                { icon: <Github className="w-5 h-5" />, href: "https://github.com/traffy221" },
                                { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/" },
                                { icon: <Mail className="w-5 h-5" />, href: "mailto:daouda.papan@gmail.com" }
                            ].map((social, i) => (
                                <a 
                                    key={i} 
                                    href={social.href}
                                    className="w-12 h-12 rounded-[1.25rem] bg-white border border-stone-200 flex items-center justify-center text-zinc-500 hover:text-rose-500 hover:border-rose-200 hover:shadow-md transition-all duration-300"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-zinc-400 font-mono-tech text-[10px] uppercase tracking-widest font-bold">
                        © {currentYear} CREATED BY TRAFFY PORTFOLIO — ALL RIGHTS RESERVED
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-zinc-500 font-mono-tech text-[10px] tracking-widest font-bold">BUILT WITH NEXT.JS</span>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
