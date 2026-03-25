'use client';

import React from 'react';
import { experienceData } from '@/lib/experience-data';
import { Briefcase, MapPin, Calendar, TrendingUp } from 'lucide-react';

const Experience: React.FC = () => {
    return (
        <section id="experience" className="py-24 px-6 relative bg-[#FAFAF9] border-t-0 overflow-hidden">
            {/* Accent */}
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="mb-20">
                    <p className="text-amber-500 font-mono-tech text-xs font-bold mb-4 tracking-[0.3em] uppercase">Mon Parcours</p>
                    <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-zinc-800 mb-6">
                        Expériences <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">Enrichissantes</span>
                    </h2>
                </div>

                <div className="space-y-8">
                    {experienceData.map((exp, index) => (
                        <div
                            key={index}
                            className="group relative bg-white/70 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-stone-200 hover:border-amber-200/50 shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-[1.25rem] bg-stone-50 border border-stone-200 flex items-center justify-center text-amber-500 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-sm">
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-heading font-bold text-zinc-800 group-hover:text-amber-500 transition-colors">{exp.role}</h3>
                                        <p className="text-rose-400 font-body font-medium">{exp.company}</p>
                                    </div>
                                </div>
                                <span className="px-5 py-2 bg-white rounded-full border border-stone-200 text-xs font-mono-tech font-semibold text-zinc-500 shadow-sm">
                                    {exp.period}
                                </span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-zinc-600 font-body text-lg leading-relaxed max-w-3xl">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2.5 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            {exp.highlight && (
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-50 text-amber-600 font-mono-tech font-bold text-[10px] rounded-full border border-amber-200 uppercase tracking-widest shadow-sm">
                                    <TrendingUp className="w-3.5 h-3.5" />
                                    {exp.highlight}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
