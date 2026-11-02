'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { projectsData, Project } from '@/lib/projects-data';
import LivePreview from '@/components/ui/LivePreview';

const statement = 'Des sites en ligne, avec de vrais utilisateurs. Sur grand écran, ils tournent en direct : entrez dedans.';

const projectNumber = (project: Project) =>
    String(projectsData.indexOf(project) + 1).padStart(2, '0');

/* ── Le texte s'allume mot après mot pendant le défilement ── */
const StatementWord: React.FC<{ word: string; progress: MotionValue<number>; range: [number, number] }> = ({ word, progress, range }) => {
    const opacity = useTransform(progress, range, [0.2, 1]);
    return <motion.span style={{ opacity }}>{word} </motion.span>;
};

const Statement: React.FC = () => {
    const ref = useRef<HTMLParagraphElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
    const words = statement.split(' ');

    if (shouldReduceMotion) {
        return <p className="max-w-5xl text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight">{statement}</p>;
    }

    return (
        <p ref={ref} className="max-w-5xl text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight">
            {words.map((word, i) => (
                <StatementWord key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
        </p>
    );
};

/* ── Sommaire : l'aperçu du projet suit le pointeur ── */
const ProjectIndex: React.FC = () => {
    const floatRef = useRef<HTMLDivElement>(null);
    const [activeSlug, setActiveSlug] = useState<string | null>(null);

    const handlePointerMove = (e: React.PointerEvent<HTMLOListElement>) => {
        if (floatRef.current) {
            floatRef.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 120}px, 0)`;
        }
    };

    return (
        <>
            <ol onPointerMove={handlePointerMove} onPointerLeave={() => setActiveSlug(null)} className="mt-14 border-t border-line">
                {projectsData.map((project) => (
                    <li key={project.slug} className="border-b border-line">
                        <a
                            href={`#${project.slug}`}
                            onPointerEnter={() => setActiveSlug(project.slug)}
                            className="group flex items-baseline gap-4 sm:gap-8 py-3 hover:bg-taxi hover:text-ink transition-colors"
                        >
                            <span className="font-mono text-sm text-taxi group-hover:text-ink sm:pl-3">{projectNumber(project)}</span>
                            <span className="font-display uppercase text-5xl sm:text-7xl lg:text-8xl leading-none transition-transform duration-300 group-hover:translate-x-3">
                                {project.title}
                            </span>
                            <span className="hidden md:block ml-auto pr-3 text-muted group-hover:text-ink">{project.kind}</span>
                        </a>
                    </li>
                ))}
            </ol>

            <div
                ref={floatRef}
                aria-hidden="true"
                className="hidden [@media(hover:hover)]:block fixed top-0 left-0 z-40 w-[380px] aspect-[16/10] pointer-events-none"
            >
                {projectsData.filter((project) => project.poster).map((project) => (
                    <Image
                        key={project.slug}
                        src={project.poster!}
                        alt=""
                        fill
                        sizes="380px"
                        className={`object-cover object-top border border-line transition-opacity duration-200 ${activeSlug === project.slug ? 'opacity-100' : 'opacity-0'}`}
                    />
                ))}
            </div>
        </>
    );
};

const ProjectFacts: React.FC<{ project: Project; compact?: boolean }> = ({ project, compact = false }) => (
    <>
        <p className="text-lg leading-relaxed">{project.summary}</p>
        <div className={compact ? 'mt-6' : ''}>
            <p className="font-display uppercase text-6xl lg:text-7xl leading-none text-taxi">{project.proofValue}</p>
            <p className="mt-2 text-muted">{project.proofLabel}</p>
        </div>
        <div className={`flex flex-col items-start gap-4 ${compact ? 'mt-6' : ''}`}>
            <p className="font-mono text-sm text-muted leading-relaxed">{project.technologies.join(' · ')}</p>
            {project.liveUrl && (
                <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 flex items-center gap-2 font-semibold text-paper border-b-2 border-taxi hover:text-taxi transition-colors"
                >
                    Visiter le site
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                    <span className="sr-only">{project.title} (nouvel onglet)</span>
                </a>
            )}
        </div>
    </>
);

/* ── Grand écran : le titre glisse et mord sur l'image ── */
const FeatureScene: React.FC<{ project: Project; flip?: boolean }> = ({ project, flip = false }) => {
    const sceneRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['start end', 'start 0.2'] });
    const scale = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 1 : 0.86, 1]);
    const x = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? '0%' : flip ? '12%' : '-12%', '0%']);

    return (
        <article ref={sceneRef} id={project.slug} className="px-5 sm:px-8 pt-20 sm:pt-32 scroll-mt-16">
            <div className={`flex justify-between gap-8 font-mono text-sm mb-2 ${flip ? 'flex-row-reverse' : ''}`}>
                <span className="text-taxi">{projectNumber(project)}</span>
                <span className="text-muted">{project.kind}</span>
            </div>

            <motion.h3
                style={{ x }}
                className={`relative z-20 pointer-events-none font-display uppercase leading-[0.9] text-[clamp(72px,15vw,250px)] -mb-[0.22em] ${flip ? 'text-right' : ''}`}
            >
                {project.title}
            </motion.h3>

            <motion.div style={{ scale }} className={`relative z-10 origin-top max-w-[calc(80svh*1.6)] ${flip ? 'mr-auto' : 'ml-auto'}`}>
                <LivePreview project={project} />
            </motion.div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-[6fr_3fr_3fr] gap-x-8 gap-y-6">
                <ProjectFacts project={project} />
            </div>
        </article>
    );
};

/* ── Écran et texte côte à côte, le texte reste visible au défilement ── */
const SplitScene: React.FC<{ project: Project }> = ({ project }) => (
    <article id={project.slug} className="px-5 sm:px-8 pt-20 sm:pt-32 scroll-mt-16 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8">
        <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
            <div className="flex justify-between gap-8 font-mono text-sm mb-2">
                <span className="text-taxi">{projectNumber(project)}</span>
                <span className="text-muted">{project.kind}</span>
            </div>
            <h3 className="font-display uppercase leading-[0.9] text-[clamp(72px,8vw,136px)] mb-6">{project.title}</h3>
            <ProjectFacts project={project} compact />
        </div>
        <div className="lg:col-span-7">
            <LivePreview project={project} />
        </div>
    </article>
);

const PairCard: React.FC<{ project: Project }> = ({ project }) => (
    <article id={project.slug} className="scroll-mt-20">
        <LivePreview project={project} />
        <div className="flex justify-between gap-8 font-mono text-sm mt-6 mb-2">
            <span className="text-taxi">{projectNumber(project)}</span>
            <span className="text-muted">{project.kind}</span>
        </div>
        <h3 className="font-display uppercase leading-[0.9] text-[clamp(64px,7vw,120px)] mb-6">{project.title}</h3>
        <ProjectFacts project={project} compact />
    </article>
);

const Projects: React.FC = () => {
    const [beggLire, ghost, depann, vod, spectra, iot] = projectsData;

    return (
        <section id="projets" className="bg-ink pb-28 sm:pb-36">
            <div className="px-5 sm:px-8 pt-24 sm:pt-36">
                <h2 className="font-mono text-sm uppercase text-taxi mb-6">Projets</h2>
                <Statement />
                <ProjectIndex />
            </div>

            <FeatureScene project={beggLire} />
            <FeatureScene project={ghost} flip />
            <SplitScene project={depann} />

            <div className="px-5 sm:px-8 pt-20 sm:pt-32 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20">
                <PairCard project={vod} />
                <PairCard project={spectra} />
            </div>

            <article id={iot.slug} className="mx-5 sm:mx-8 mt-20 sm:mt-32 py-10 border-y border-line scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-6">
                <div className="lg:col-span-4">
                    <div className="font-mono text-sm mb-2 flex gap-4">
                        <span className="text-taxi">{projectNumber(iot)}</span>
                        <span className="text-muted">{iot.kind}</span>
                    </div>
                    <h3 className="font-display uppercase leading-[0.9] text-[clamp(56px,6vw,96px)]">{iot.title}</h3>
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-[4fr_2fr_2fr] gap-x-8 gap-y-6">
                    <ProjectFacts project={iot} />
                </div>
            </article>
        </section>
    );
};

export default Projects;
