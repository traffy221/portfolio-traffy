'use client';

import React, { useState } from 'react';
import { projectsData, Project } from '@/lib/projects-data';
import { ArrowUpRight, Code2, ExternalLink, Github, X, Sparkles, FolderDot, Monitor, ImageIcon } from 'lucide-react';

const Projects: React.FC = () => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [previewMode, setPreviewMode] = useState(false);

    const handleCloseModal = () => {
        setSelectedProject(null);
        setPreviewMode(false);
    };

    return (
        <section id="projects" className="py-32 px-6 relative bg-white overflow-hidden">
            {/* Elegant Background Accents */}
            <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-rose-100/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-40 right-1/4 w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="w-full mb-24 flex flex-col items-center text-center relative">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-stone-200 shadow-sm mb-6">
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                        <span className="text-zinc-600 font-mono-tech text-[10px] uppercase tracking-[0.2em] font-bold">
                            Réalisations
                        </span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-heading font-extrabold text-zinc-800 leading-[1.1] tracking-tight mb-6 max-w-4xl">
                        Des Projets <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-fuchsia-400 to-indigo-400">
                            Inspirants & Performants.
                        </span>
                    </h2>
                    <p className="text-zinc-500 font-body text-xl max-w-2xl leading-relaxed">
                        Découvrez une sélection de réalisations où l'expérience utilisateur et les besoins business se rencontrent avec élégance.
                    </p>
                </div>

                {/* Ultra-Premium Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
                    {projectsData.map((project, index) => {
                        // Bento logic
                        const isLarge = index === 0;
                        const isWide = index === 3;
                        const isTall = index === 1;

                        const colSpan = isLarge ? 'md:col-span-2 lg:col-span-2' : isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1';
                        const rowSpan = isLarge ? 'row-span-2' : isTall ? 'row-span-2' : 'row-span-1';

                        return (
                            <div
                                key={project.title}
                                onClick={() => setSelectedProject(project)}
                                className={`${colSpan} ${rowSpan} group relative rounded-[2.5rem] overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 bg-stone-100 border border-stone-200/50`}
                            >
                                {/* Image / Gradient Background */}
                                {project.image ? (
                                    <div 
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                        style={{ backgroundImage: `url(${project.image})` }}
                                    ></div>
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-br from-stone-100 to-stone-200 transition-transform duration-1000 group-hover:scale-110"></div>
                                )}
                                
                                {/* Overlay Gradient for Readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                                {/* Floating Icon Top Right */}
                                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 -translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                    <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" />
                                </div>

                                {/* Content Bottom */}
                                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 flex flex-col justify-end h-full">
                                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white mb-3 leading-tight drop-shadow-lg">
                                            {project.title}
                                        </h3>
                                        <p className="text-white/80 font-body text-lg leading-relaxed mb-6 line-clamp-2 md:line-clamp-3 opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto transition-all duration-500 overflow-hidden text-ellipsis drop-shadow-md">
                                            {project.description}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.slice(0, 3).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-4 py-1.5 text-[10px] sm:text-xs font-mono-tech font-bold text-white bg-white/20 backdrop-blur-sm rounded-full border border-white/30"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.technologies.length > 3 && (
                                                <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white text-xs font-bold">
                                                    +{project.technologies.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Focus Mode (Modal) */}
            {selectedProject && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-fade-in"
                    onClick={handleCloseModal}
                >
                    <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"></div>

                    <div
                        className="relative w-full max-w-5xl bg-white border border-stone-200 rounded-[3rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col max-h-[90vh] animate-fade-in-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header Area (Image or Iframe) */}
                        <div className={`relative w-full overflow-hidden shrink-0 transition-all duration-700 ${previewMode ? 'h-[60vh] md:h-[70vh]' : 'h-64 md:h-80'}`}>
                            {previewMode && selectedProject.liveUrl ? (
                                <div className="w-full h-full bg-stone-100 relative">
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-400"></div>
                                    </div>
                                    <iframe 
                                        src={selectedProject.liveUrl} 
                                        className="relative z-10 w-full h-full border-0 bg-white"
                                        title={`Preview of ${selectedProject.title}`}
                                        loading="lazy"
                                    />
                                </div>
                            ) : (
                                <>
                                    {selectedProject.image ? (
                                        <div 
                                            className="absolute inset-0 bg-cover bg-center"
                                            style={{ backgroundImage: `url(${selectedProject.image})` }}
                                        ></div>
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-indigo-100 flex items-center justify-center">
                                            <FolderDot className="w-32 h-32 text-white opacity-50" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none"></div>
                                    
                                    <div className="absolute bottom-0 left-0 p-10 md:p-12 w-full z-10 translate-y-8 pointer-events-none">
                                        <p className="text-rose-500 font-mono-tech text-xs mb-3 uppercase tracking-[0.3em] font-bold drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">Découverte du projet</p>
                                        <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-zinc-900 leading-tight drop-shadow-[0_4px_8px_rgba(255,255,255,0.5)]">{selectedProject.title}</h2>
                                    </div>
                                </>
                            )}

                            {/* Top Right Controls */}
                            <div className="absolute top-6 right-6 flex items-center gap-3 z-30">
                                {!previewMode && selectedProject.liveUrl && (
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); setPreviewMode(true); }}
                                        className="px-5 py-3 rounded-full bg-zinc-900/90 hover:bg-rose-500 backdrop-blur-md text-white font-heading font-bold text-sm tracking-wide transition-all duration-300 shadow-xl flex items-center gap-3 group border border-white/10"
                                    >
                                        <Monitor className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                        Prévisualiser le site
                                    </button>
                                )}
                                
                                {previewMode && (
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); setPreviewMode(false); }}
                                        className="px-5 py-3 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-stone-200 text-zinc-800 font-heading font-bold text-sm tracking-wide transition-all duration-300 shadow-xl flex items-center gap-3 group"
                                    >
                                        <ImageIcon className="w-4 h-4 group-hover:text-rose-500 transition-colors" />
                                        Fermer l'aperçu
                                    </button>
                                )}

                                <button
                                    onClick={handleCloseModal}
                                    className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-md shadow-sm border border-stone-200 hover:bg-white flex items-center justify-center text-zinc-800 transition-all shrink-0 hover:rotate-90 group"
                                >
                                    <X className="w-5 h-5 group-hover:text-rose-500" />
                                </button>
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="p-10 md:p-12 md:pt-16 overflow-y-auto custom-scrollbar flex-1 bg-white">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                                <div className="lg:col-span-2 space-y-12">
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {selectedProject.technologies.map(tech => (
                                            <span key={tech} className="px-5 py-2 bg-stone-50 text-zinc-600 font-mono-tech text-xs font-bold shadow-sm rounded-full border border-stone-200">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-heading font-bold text-zinc-800 mb-6 flex items-center gap-3">
                                            <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                                            L'Histoire du Projet
                                        </h3>
                                        <p className="text-zinc-600 font-body text-lg leading-relaxed">{selectedProject.description}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-heading font-bold text-zinc-800 mb-6 flex items-center gap-3">
                                            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                                            Notre Approche
                                        </h3>
                                        <p className="text-zinc-600 font-body text-lg leading-relaxed whitespace-pre-wrap">{selectedProject.longDescription}</p>
                                    </div>
                                </div>
                                <div className="space-y-8">
                                    {/* Action Buttons */}
                                    <div className="flex flex-col gap-4">
                                        {selectedProject.liveUrl ? (
                                            <button
                                                onClick={() => setPreviewMode(true)}
                                                className="w-full py-5 bg-zinc-900 hover:bg-rose-500 text-white font-heading font-bold rounded-full text-center transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-rose-500/20 hover:-translate-y-1 active:scale-95 duration-300"
                                            >
                                                <Monitor className="w-5 h-5" />
                                                Tester en direct
                                            </button>
                                        ) : null}
                                        {selectedProject.liveUrl && (
                                            <a
                                                href={selectedProject.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full py-5 bg-white hover:bg-stone-50 text-zinc-800 font-heading font-bold rounded-full text-center transition-all flex items-center justify-center gap-3 border border-stone-200 shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95 duration-300"
                                            >
                                                <ExternalLink className="w-5 h-5" />
                                                Site Officiel
                                            </a>
                                        )}
                                        {selectedProject.githubUrl && (
                                            <a
                                                href={selectedProject.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full py-5 bg-stone-50 hover:bg-stone-100 text-zinc-800 font-heading font-bold rounded-full text-center transition-all flex items-center justify-center gap-3 border border-stone-200 shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95 duration-300"
                                            >
                                                <Github className="w-5 h-5" />
                                                Code Source
                                            </a>
                                        )}
                                    </div>

                                    {/* Abstract Visual Detail */}
                                    <div className="p-8 bg-stone-50 rounded-[2.5rem] border border-stone-200 flex items-center justify-center">
                                       <div className="text-center">
                                            <div className="w-16 h-16 mx-auto rounded-full bg-white shadow-sm border border-rose-100 flex items-center justify-center mb-4 text-rose-400">
                                                <Sparkles className="w-6 h-6" />
                                            </div>
                                            <p className="text-xs font-mono-tech uppercase tracking-widest text-zinc-400 font-bold">Fait avec passion.</p>
                                       </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
