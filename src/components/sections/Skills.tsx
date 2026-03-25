'use client';

import React from 'react';
import { skillsData, skillCategories } from '@/lib/skills-data';
import { Code2, Layers, Database, Shield } from 'lucide-react';

const categoryConfig: Record<string, { icon: React.ReactNode; gradient: string; accent: string; bg: string }> = {
    'Langages': {
        icon: <Code2 className="w-5 h-5" />,
        gradient: 'from-orange-500 to-rose-500',
        accent: 'text-orange-600',
        bg: 'bg-orange-50'
    },
    'Frameworks': {
        icon: <Layers className="w-5 h-5" />,
        gradient: 'from-blue-500 to-cyan-500',
        accent: 'text-blue-600',
        bg: 'bg-blue-50'
    },
    'Bases de données': {
        icon: <Database className="w-5 h-5" />,
        gradient: 'from-emerald-500 to-teal-500',
        accent: 'text-emerald-600',
        bg: 'bg-emerald-50'
    },
    'Sécurité & Outils': {
        icon: <Shield className="w-5 h-5" />,
        gradient: 'from-violet-500 to-purple-500',
        accent: 'text-violet-600',
        bg: 'bg-violet-50'
    }
};

const Skills: React.FC = () => {
    return (
        <section id="skills" className="py-24 px-6 relative bg-white overflow-hidden border-t-0">
            {/* Geometric Accent */}
            <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-rose-200/20 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="mb-20">
                    <p className="text-zinc-400 font-mono-tech text-xs font-bold mb-4 tracking-[0.3em] uppercase">Mes Outils Favoris</p>
                    <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-zinc-800 mb-6">
                        Compétences <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-amber-500">& Outils</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category) => {
                        const items = skillsData.filter(s => s.category === category).map(s => s.name);
                        return (
                            <div key={category} className="bg-stone-50 p-8 rounded-[2rem] border border-stone-200 hover:border-rose-200 shadow-sm hover:shadow-xl transition-all duration-500 group">
                                <h3 className="text-xl font-heading font-bold text-zinc-800 mb-6 flex items-center gap-3 group-hover:text-rose-500 transition-colors">
                                    <span className="w-2.5 h-2.5 bg-rose-400 rounded-full shadow-[0_0_8px_rgba(251,113,133,0.5)]"></span>
                                    {category}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {items.map((skill, sidx) => (
                                        <span 
                                            key={sidx}
                                            className="px-4 py-2 bg-white border border-stone-100 rounded-[1rem] text-[11px] font-mono-tech font-bold text-zinc-500 hover:bg-stone-50 hover:text-rose-500 hover:border-rose-100 shadow-sm transition-all cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Meta Stats conviviales */}
                <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Projets Réussis', val: '15+' },
                        { label: 'Tasses de café', val: '∞' },
                        { label: 'Satisfaction', val: '100%' },
                        { label: 'Performance', val: 'Optimale' }
                    ].map(stat => (
                        <div key={stat.label} className="p-6 border-l border-stone-200">
                            <span className="block text-2xl font-heading font-extrabold text-zinc-800 mb-1">{stat.val}</span>
                            <span className="text-[10px] font-mono-tech uppercase tracking-widest text-zinc-400 font-bold">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
