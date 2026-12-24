import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import LiveSite from '@/components/ui/LiveSite';
import { findCaseStudy } from '@/lib/case-studies';
import { projectStops } from '@/lib/journey-stops';
import { projectsData } from '@/lib/projects-data';

/* Chaque projet est un arrêt : le panneau en 3D montre le site, le texte se place de l'autre côté */
const Projects: React.FC = () => (
    <section id="projets" aria-label="Projets">
        {projectsData.map((project, i) => {
            const stop = projectStops[i];
            return (
                <article
                    key={project.slug}
                    id={project.slug}
                    data-stop
                    className="relative min-h-[150svh] first:mt-[40svh]"
                    style={{ color: stop.text, '--stop': stop.ground } as React.CSSProperties}
                >
                    <div className={`min-h-svh flex flex-col justify-end lg:justify-center px-5 sm:px-8 pb-6 lg:pb-0 lg:pt-16 ${i % 2 ? 'lg:items-end' : ''}`}>
                        <div className="stop-text lg:w-[34vw] max-w-[36rem]">
                            <h2 className="font-display leading-[0.98] tracking-[-0.01em] text-[clamp(2.4rem,4.7vw,5.4rem)]">{project.title}</h2>
                            <p className="mt-3 text-lg font-semibold">{project.kind}</p>

                            {project.poster && (
                                <Image src={project.poster} alt={`Page d'accueil de ${project.title}`} width={1440} height={900} className="scene-fallback mt-5 w-full h-auto" />
                            )}

                            <p className="mt-4 lg:mt-6 text-base lg:text-lg leading-relaxed">{project.summary}</p>
                            <p className="mt-4 lg:mt-6 flex flex-wrap items-baseline gap-x-3">
                                <span className="font-display text-3xl lg:text-4xl">{project.proofValue}</span>
                                <span className="font-medium">{project.proofLabel}</span>
                            </p>
                            <p className="hidden sm:block mt-4 font-medium">{project.technologies.join(', ')}</p>

                            {project.liveUrl && (
                                <div className="mt-5 lg:mt-7 flex flex-wrap gap-2">
                                    {findCaseStudy(project.slug) && (
                                        <Link href={`/projets/${project.slug}`} className="btn bg-ink text-white hover:bg-sun hover:text-ink">
                                            Voir le projet
                                            <ArrowRight className="w-5 h-5" aria-hidden="true" />
                                            <span className="sr-only">{project.title}</span>
                                        </Link>
                                    )}
                                    {project.embeddable && <LiveSite project={project} />}
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink hover:bg-sun">
                                        Visiter le site
                                        <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                                        <span className="sr-only">{project.title} (nouvel onglet)</span>
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </article>
            );
        })}
    </section>
);

export default Projects;
