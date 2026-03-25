'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Code2, Rocket, Briefcase, Mail, User } from 'lucide-react';

const navLinks = [
    { label: 'Services', href: '#services', icon: <Code2 className="w-4 h-4" /> },
    { label: 'Projets', href: '#projects', icon: <Rocket className="w-4 h-4" /> },
    { label: 'Expérience', href: '#experience', icon: <Briefcase className="w-4 h-4" /> },
    { label: 'Compétences', href: '#skills', icon: <User className="w-4 h-4" /> },
];

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Desktop Navigation */}
            <header 
                className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 hidden md:block ${
                    isScrolled ? 'py-4' : 'py-8'
                }`}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <div className={`relative flex items-center justify-between p-2 rounded-[2rem] border transition-all duration-700 ${
                        isScrolled 
                        ? 'bg-white/80 backdrop-blur-2xl border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.3)]' 
                        : 'bg-transparent border-transparent'
                    }`}>
                        {/* Logo */}
                        <a href="#" className="flex items-center gap-3 pl-4 focus:outline-none group">
                            <div className="w-10 h-10 rounded-2xl bg-white border border-rose-100 flex items-center justify-center text-rose-500 font-heading font-bold shadow-sm group-hover:rotate-6 transition-transform">
                                PN
                            </div>
                            <span className={`text-sm font-heading font-bold tracking-widest text-slate-900 transition-opacity duration-500 ${isScrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
                                PAPA DAOUDA
                            </span>
                        </a>

                        {/* Nav Links */}
                        <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="relative px-5 py-2 text-xs font-heading font-medium uppercase tracking-widest text-zinc-500 hover:text-rose-500 transition-colors group"
                                >
                                    <span className="relative z-10">{link.label}</span>
                                    <span className="absolute inset-0 bg-rose-50 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-rose-400 group-hover:w-1/2 transition-all duration-300"></span>
                                </a>
                            ))}
                        </nav>

                        {/* CTA */}
                        <a
                            href="#contact"
                            className="bg-zinc-900 text-white text-xs font-heading font-semibold px-8 py-3.5 rounded-full hover:bg-rose-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-zinc-900/10"
                        >
                            CONTACTER
                        </a>
                    </div>
                </div>
            </header>

            {/* Mobile Header */}
            <header className={`md:hidden fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
                isScrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200 py-4' : 'bg-transparent py-6'
            }`}>
                <div className="flex items-center justify-between px-6">
                    <a href="#" className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center text-slate-900 font-heading font-bold">
                        PN
                    </a>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 border border-slate-200 text-slate-900"
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 animate-fade-in">
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-100 border border-slate-200 text-slate-900 font-heading font-bold text-sm"
                                >
                                    <span className="text-[#6366F1]">{link.icon}</span>
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="mt-4 w-full py-4 bg-[#6366F1] text-slate-900 font-heading font-bold rounded-2xl text-center shadow-lg"
                            >
                                ME CONTACTER
                            </a>
                        </nav>
                    </div>
                )}
            </header>
        </>
    );
};

export default Header;
