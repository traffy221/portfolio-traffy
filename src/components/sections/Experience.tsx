'use client';

import React from 'react';
import { experienceData } from '@/lib/experience-data';
import { Briefcase, MapPin, TrendingUp, Zap } from 'lucide-react';

const Experience: React.FC = () => {
    return (
        <section id="experience" className="py-24 px-6 relative bg-[#111118] overflow-hidden">
            <div className="absolute inset-0 bg-dot"></div>
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-500/[0.04] rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                <div className="mb-20">
                    <p className="text-cyan-400 font-[family-name:var(--font-mono)] text-xs font-bold mb-4 tracking-[0.3em] uppercase glow-text-cyan">Mon Parcours</p>
                    <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] mb-6">
                        Expériences <span className="text-gradient-main">Enrichissantes</span>
                    </h2>
                </div>

                <div className="relative">
                    <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 via-violet-400/40 to-transparent hidden md:block"></div>

                    <div className="space-y-8">
                        {experienceData.map((exp, index) => (
                            <div key={index} className="group relative md:pl-20">
                                <div className={`absolute left-4 top-12 w-7 h-7 rounded-full border-4 border-[#111118] shadow-md hidden md:flex items-center justify-center z-10 ${exp.isCurrent ? 'bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-[#3A3A4A]'}`}>
                                    {exp.isCurrent && <span className="w-2 h-2 rounded-full bg-white"></span>}
                                </div>

                                <div className={`relative glass-dark p-10 rounded-2xl hover:bg-white/[0.04] transition-all duration-500 border-glow ${exp.isCurrent ? 'shadow-[0_0_30px_rgba(6,182,212,0.06)]' : ''}`}>
                                    {exp.isCurrent && (
                                        <div className="absolute -top-3 right-8 inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-[family-name:var(--font-mono)] font-bold text-[10px] rounded-lg uppercase tracking-widest shadow-lg shadow-cyan-500/20">
                                            <Zap className="w-3 h-3" />
                                            Poste actuel
                                        </div>
                                    )}

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                                        <div className="flex items-center gap-5">
                                            <div className={`w-14 h-14 rounded-xl border flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all ${exp.isCurrent ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-white/[0.03] border-white/[0.06] text-[#8888A0]'}`}>
                                                <Briefcase className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold text-[#F0F0F5] group-hover:text-cyan-400 transition-colors">{exp.role}</h3>
                                                <p className="text-violet-400 font-[family-name:var(--font-body)] font-medium">{exp.company}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="px-4 py-1.5 bg-white/[0.03] rounded-lg border border-white/[0.06] text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#55556A]">{exp.location}</span>
                                            <span className="px-5 py-2 bg-white/[0.03] rounded-lg border border-white/[0.06] text-xs font-[family-name:var(--font-mono)] font-semibold text-[#8888A0]">{exp.period}</span>
                                        </div>
                                    </div>

                                    <ul className="space-y-4 mb-8">
                                        {exp.description.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-[#8888A0] font-[family-name:var(--font-body)] text-lg leading-relaxed max-w-3xl">
                                                <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2.5 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>

                                    {exp.highlight && (
                                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 text-amber-400 font-[family-name:var(--font-mono)] font-bold text-[10px] rounded-lg border border-amber-500/20 uppercase tracking-widest">
                                            <TrendingUp className="w-3.5 h-3.5" />{exp.highlight}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
