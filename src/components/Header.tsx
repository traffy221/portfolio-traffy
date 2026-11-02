'use client';

import React, { useEffect, useState } from 'react';

const navLinks = [
    { label: 'Projets', href: '#projets' },
    { label: 'Services', href: '#services' },
    { label: 'Parcours', href: '#parcours' },
    { label: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMenuOpen) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKey);
        };
    }, [isMenuOpen]);

    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-ink/90 backdrop-blur-sm border-b border-line">
            <div className="h-16 px-5 sm:px-8 flex items-center justify-between gap-6">
                <a href="#top" className="font-display text-2xl uppercase tracking-wide text-paper hover:text-taxi transition-colors">
                    Papa Daouda
                </a>

                <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="py-3 text-sm font-medium text-paper hover:text-taxi transition-colors">
                            {link.label}
                        </a>
                    ))}
                    <a href="#contact" className="px-5 py-2.5 bg-taxi text-ink text-sm font-semibold hover:bg-paper transition-colors">
                        Démarrer un projet
                    </a>
                </nav>

                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-expanded={isMenuOpen}
                    aria-controls="menu-mobile"
                    className="md:hidden min-h-11 px-3 -mr-3 text-sm font-semibold text-paper"
                >
                    {isMenuOpen ? 'Fermer' : 'Menu'}
                </button>
            </div>

            {isMenuOpen && (
                <nav id="menu-mobile" aria-label="Navigation mobile" className="md:hidden h-[calc(100svh-4rem)] bg-ink px-5 py-8 flex flex-col gap-2">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="font-display text-7xl uppercase leading-tight text-paper active:text-taxi"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
};

export default Header;
