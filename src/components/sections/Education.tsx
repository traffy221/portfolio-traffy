'use client';

import React from 'react';
import { educationData } from '@/lib/education-data';
import { GraduationCap, Building2, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Education: React.FC = () => {
    return (
        <section id="education" className="py-24 px-6 lg:px-12 bg-[#0A0A0F] relative overflow-hidden">
            {/* Background Grid & Glows */}
            <div className="absolute inset-0 bg-dot opacity-50 pointer-events-none"></div>
            <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-violet-500/[0.04] rounded-full blur-[140px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-16">
                    <p className="text-violet-400 font-[family-name:var(--font-mono)] text-xs font-bold mb-3 tracking-[0.3em] uppercase">
                        Parcours Académique
                    </p>
                    <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] tracking-tight">
                        Diplômes &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Formations</span>
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {educationData.map((edu, index) => (
                        <motion.div
                            key={edu.degree}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group bg-[#111118]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/[0.06] hover:border-violet-500/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)] transition-all duration-500 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                                        <GraduationCap className="w-6 h-6" />
                                    </div>
                                    <span className="px-3 py-1 bg-white/[0.04] rounded-lg border border-white/[0.06] text-[10px] font-[family-name:var(--font-mono)] font-bold text-[#8888A0]">
                                        {edu.period}
                                    </span>
                                </div>

                                <h3 className="text-xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] mb-3 group-hover:text-cyan-400 transition-colors leading-tight">
                                    {edu.degree}
                                </h3>

                                <p className="flex items-center gap-2 text-violet-300 font-[family-name:var(--font-body)] font-medium text-sm mb-6">
                                    <Building2 className="w-4 h-4 text-violet-400 shrink-0" />
                                    <span>{edu.institution} — {edu.location}</span>
                                </p>
                            </div>

                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl font-[family-name:var(--font-mono)] font-semibold w-max">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {edu.status || 'Diplôme Obtenu'}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
