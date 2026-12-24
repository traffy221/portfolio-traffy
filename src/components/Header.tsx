'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const navLinks = [
    { label: 'Projets', href: '/#projets' },
    { label: 'Services', href: '/#services' },
    { label: 'Parcours', href: '/#parcours' },
    { label: 'Contact', href: '/#contact' },
];

const Header: React.FC<{ time?: string }> = ({ time = '18 h 45' }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeHref, setActiveHref] = useState('');

    // La section qui traverse le milieu de l'écran est la section courante
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveHref(`/#${entry.target.id}`);
            });
        }, { rootMargin: '-50% 0px -50% 0px' });
        document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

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
        <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
            <div className="flex items-start justify-between">
                <Link href="/#top" className="relative z-10 pointer-events-auto min-h-12 px-5 sm:px-8 rounded-br-3xl flex items-center bg-ink text-white font-display text-lg hover:bg-sun hover:text-ink transition-colors">
                    Papa Daouda
                </Link>

                {/* Heure du trajet, mise à jour par SceneBackdrop sur l'accueil */}
                <span id="journey-clock" aria-hidden="true" className="mr-auto -ml-6 min-h-12 pl-10 pr-5 rounded-br-3xl hidden sm:flex items-center bg-sun text-ink font-semibold tabular-nums">{time}</span>

                <nav aria-label="Navigation principale" className="pointer-events-auto hidden md:flex overflow-hidden rounded-bl-3xl bg-white text-ink">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            aria-current={activeHref === link.href ? 'true' : undefined}
                            className="min-h-12 px-5 flex items-center font-semibold hover:bg-sun aria-[current]:bg-ink aria-[current]:text-white transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-expanded={isMenuOpen}
                    aria-controls="menu-mobile"
                    className="pointer-events-auto md:hidden min-h-12 px-6 rounded-bl-3xl bg-white text-ink font-semibold"
                >
                    {isMenuOpen ? 'Fermer' : 'Menu'}
                </button>
            </div>

            {isMenuOpen && (
                <nav id="menu-mobile" aria-label="Navigation mobile" className="pointer-events-auto md:hidden h-[calc(100svh-3rem)] bg-sun text-ink px-5 py-10 flex flex-col gap-3">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="font-display text-5xl leading-tight tracking-[-0.01em]">
                            {link.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
};

export default Header;
