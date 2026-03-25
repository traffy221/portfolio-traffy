'use client';

import React from 'react';
import { educationData } from '@/lib/education-data';
import { GraduationCap, Building2, Calendar, Award } from 'lucide-react';

const Education: React.FC = () => {
    return (
        <section id="education" className="py-32 px-6 relative bg-white overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F59E0B]/5 rounded-full blur-[150px] pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="mb-20">
                    <p className="text-[#F59E0B] font-mono-tech text-xs font-bold mb-4 tracking-[0.3em] uppercase">Formation</p>
                    <h2 className="text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-6">
                        Diplômes <span className="text-slate-900/20">& Certifications</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {educationData.map((edu, index) => (
                        <div
                            key={index}
                            className="group relative glass-premium p-8 rounded-[2rem] border border-slate-200 hover:border-[#F59E0B]/30 transition-all duration-500 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-8">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#F59E0B] group-hover:scale-110 transition-transform">
                                        <GraduationCap className="w-7 h-7" />
                                    </div>
                                    <span className="px-3 py-1.5 bg-slate-100 rounded-full border border-slate-200 text-[10px] font-mono-tech text-slate-600">
                                        {edu.period}
                                    </span>
                                </div>

                                <h3 className="text-xl font-heading font-bold text-slate-900 mb-3 group-hover:text-[#F59E0B] transition-colors leading-tight">
                                    {edu.degree}
                                </h3>

                                <p className="flex items-center gap-2 text-[#6366F1] font-body font-medium text-sm mb-6">
                                    <Building2 className="w-4 h-4" />
                                    {edu.institution}
                                </p>
                            </div>

                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl font-mono-tech w-max">
                                <Award className="w-4 h-4" />
                                {edu.status}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
