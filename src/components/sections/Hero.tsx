'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const scrollToServices = () => {
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-6 relative bg-[#FAFAF9] overflow-hidden">
            {/* Geometric Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-400/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-400/20 rounded-full blur-[120px]"></div>
            </div>

            <div className={`w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center relative z-10 transition-all duration-1000 ease-out py-20 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                
                {/* Status Badge */}
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white shadow-sm border border-stone-200 mb-8 hover:shadow-md transition-shadow cursor-default">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.5)] animate-pulse"></span>
                    <span className="text-[10px] md:text-xs font-heading font-semibold text-zinc-600 uppercase tracking-[0.2em]">
                        Ouvert aux nouvelles collaborations
                    </span>
                </div>

                {/* Welcoming Hook */}
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-extrabold tracking-tight text-zinc-800 mb-8 max-w-5xl leading-[1.1]">
                    Créons ensemble des <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-fuchsia-400 to-indigo-400 leading-tight">
                        Expériences Uniques
                    </span>
                </h1>

                <div className="max-w-2xl mx-auto mb-16">
                    <p className="text-lg md:text-xl text-zinc-600 font-body leading-relaxed">
                        Développeur passionné, je vous accompagne de l'idée initiale à sa concrétisation. 
                        Je transforme votre <span className="text-zinc-800 font-semibold italic">vision créative</span> en <span className="text-zinc-800 font-semibold underline decoration-rose-400/50 underline-offset-4">réalité digitale</span> avec soin et expertise.
                    </p>
                </div>

                {/* grid-based stats removed */}

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <button
                        onClick={scrollToServices}
                        className="group relative px-10 py-5 bg-zinc-900 text-white font-heading font-medium rounded-full overflow-hidden transition-all hover:bg-rose-500 hover:shadow-2xl hover:shadow-rose-500/20 active:scale-95 flex items-center gap-3"
                    >
                        <span className="relative z-10">Découvrir mes services</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                    </button>
                    
                    <a
                        href="/cv.pdf"
                        download
                        className="group px-10 py-5 rounded-full bg-white border border-stone-200 text-zinc-700 font-heading font-medium hover:bg-stone-50 hover:border-rose-200 hover:text-rose-500 transition-all hover:shadow-lg active:scale-95 flex items-center gap-3"
                    >
                        <span>Parcourir mon parcours</span>
                        <ChevronDown className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </a>
                </div>
            </div>

            {/* Aesthetic Detail */}
            <div className="absolute bottom-10 right-10 hidden xl:block">
                <p className="font-heading text-[10px] text-zinc-400 rotate-90 origin-right tracking-[0.5em] uppercase font-bold">
                    passion + design + code
                </p>
            </div>
        </section>
    );
};

export default Hero;
