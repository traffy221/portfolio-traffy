'use client';

import React from 'react';
import { Code2, Rocket, LineChart, Sparkles, ArrowRight } from 'lucide-react';

const servicesData = [
    {
        icon: <Code2 className="w-8 h-8" />,
        title: "Création d'Applications Web",
        description: "Nous concevons ensemble des plateformes web intuitives et robustes, parfaitement alignées avec votre vision et celle de vos utilisateurs.",
        keywords: ["React/Next.js", "Node.js", "Laravel", "APIs Complexes"],
        baseColor: "rose",
        gradient: "from-rose-400 to-orange-400",
        shadow: "shadow-[0_0_40px_rgba(251,113,133,0.15)]",
    },
    {
        icon: <Rocket className="w-8 h-8" />,
        title: "Optimisation de l'Expérience",
        description: "J'améliore la fluidité de votre site et sa présence en ligne pour offrir à vos visiteurs une navigation sans faille et mémorable.",
        keywords: ["SEO Local", "Web Vitals", "JSON-LD", "Opt. Médias"],
        baseColor: "emerald",
        gradient: "from-emerald-400 to-teal-400",
        shadow: "shadow-[0_0_40px_rgba(52,211,153,0.15)]",
    },
    {
        icon: <LineChart className="w-8 h-8" />,
        title: "Analyse & Accompagnement",
        description: "Je vous guide dans la compréhension de vos données avec bienveillance, pour vous aider à pérenniser vos résultats sereinement.",
        keywords: ["Google Ads", "GTM", "Tests Automatisés", "Refactoring"],
        baseColor: "indigo",
        gradient: "from-indigo-400 to-violet-400",
        shadow: "shadow-[0_0_40px_rgba(129,140,248,0.15)]",
    }
];

const Services: React.FC = () => {
    return (
        <section id="services" className="py-32 px-6 bg-[#FAFAF9] relative overflow-hidden">
            {/* Elegant Background Accents */}
            <div className="absolute top-0 right-0 w-full h-full opacity-40 pointer-events-none">
                <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-rose-200/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-amber-200/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white rounded-[100%] blur-3xl rotate-45"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="w-full mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 relative">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-stone-200 shadow-sm mb-6">
                            <Sparkles className="w-4 h-4 text-rose-400" />
                            <span className="text-zinc-600 font-mono-tech text-[10px] uppercase tracking-[0.2em] font-bold">
                                Ma Démarche
                            </span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-heading font-extrabold text-zinc-800 leading-[1.1] tracking-tight">
                            Un accompagnement <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-400 to-indigo-400">
                                d'Excellence.
                            </span>
                        </h2>
                    </div>
                    <div className="max-w-md pb-4">
                        <p className="text-zinc-500 font-body text-lg leading-relaxed">
                            Je vous aide à concrétiser vos projets avec des solutions élégantes, réfléchies et fondamentalement adaptées à vos besoins réels. Chaque détail compte.
                        </p>
                    </div>
                </div>

                {/* Staggered Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            className={`group relative rounded-[3rem] bg-white/95 backdrop-blur-sm border border-stone-100 hover:border-white ${service.shadow} transition-all duration-700 hover:-translate-y-4 overflow-hidden
                                        ${index === 1 ? 'lg:mt-16' : index === 2 ? 'lg:mt-32' : ''}`}
                        >
                            {/* Inner Hover Glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700`}></div>
                            <div className={`absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br ${service.gradient} rounded-full blur-[80px] opacity-0 group-hover:opacity-30 transition-all duration-700 group-hover:scale-150`}></div>

                            <div className="p-10 md:p-12 relative z-10 flex flex-col h-full min-h-[450px]">
                                {/* Top Section with Icon & Arrow */}
                                <div className="flex justify-between items-start mb-12">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-white rounded-3xl blur-sm scale-110 opacity-50"></div>
                                        <div className={`w-20 h-20 rounded-[1.5rem] bg-stone-50 border border-stone-100 flex items-center justify-center text-zinc-800 shadow-sm relative z-10 overflow-hidden group-hover:shadow-lg transition-all duration-500`}>
                                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                                            <div className="group-hover:scale-110 group-hover:rotate-[5deg] transition-transform duration-500 relative z-10 text-zinc-700 group-hover:text-zinc-900">
                                                {service.icon}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 rounded-full border border-stone-100 flex items-center justify-center text-zinc-400 group-hover:bg-zinc-900 group-hover:text-white group-hover:border-zinc-900 transition-all duration-500 -rotate-45 group-hover:rotate-0">
                                        <ArrowRight className="w-5 h-5" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div>
                                    <h3 className="text-3xl font-heading font-extrabold text-zinc-800 mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-zinc-800 group-hover:to-zinc-500 transition-all duration-500 leading-tight">
                                        {service.title}
                                    </h3>
                                    <p className="text-zinc-500 font-body text-lg leading-relaxed mb-10 group-hover:text-zinc-700 transition-colors duration-500">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Keywords */}
                                <div className="mt-auto pt-8 border-t border-stone-100/50 flex flex-wrap gap-2 relative z-10">
                                    {service.keywords.map((kw, i) => (
                                        <span 
                                            key={i} 
                                            className="px-4 py-2 bg-stone-50 border border-stone-100 rounded-full text-xs font-mono-tech font-bold text-zinc-500 group-hover:bg-white group-hover:shadow-sm transition-all duration-500"
                                        >
                                            {kw}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
