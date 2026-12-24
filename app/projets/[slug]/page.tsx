import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Billboard from '@/components/project/Billboard';
import LiveSite from '@/components/ui/LiveSite';
import { caseStudies, findCaseStudy } from '@/lib/case-studies';
import { formatHour, projectStops } from '@/lib/journey-stops';
import { projectsData } from '@/lib/projects-data';

interface Props {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

const load = (slug: string) => {
    const index = projectsData.findIndex((project) => project.slug === slug);
    const study = findCaseStudy(slug);
    if (index === -1 || !study) throw new Error(`Projet sans page : ${slug}`);
    return { project: projectsData[index], stop: projectStops[index], study };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const { project, study } = load(slug);
    const title = `${project.title}, ${project.kind.toLowerCase()} — Papa Daouda Ndiaye`;
    const description = `${study.intro} ${study.role}. ${project.technologies.slice(0, 4).join(', ')}.`;
    const images = [{ url: `/images/share/${slug}.jpg`, width: 1200, height: 630, alt: project.title }];
    return {
        title,
        description,
        alternates: { canonical: `/projets/${slug}` },
        openGraph: { type: 'article', locale: 'fr_FR', siteName: 'Papa Daouda Ndiaye', url: `/projets/${slug}`, title, description, images },
        twitter: { card: 'summary_large_image', title, description, images },
    };
}

const headingClass = 'font-display leading-[1.02] tracking-[-0.01em] text-[clamp(2.2rem,4.4vw,4.6rem)]';

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
    const { project, stop, study } = load(slug);
    const next = load(caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length].slug);
    const sky = (light: typeof stop) => `linear-gradient(${light.top}, ${light.horizon})`;

    return (
        <>
            <Header time={formatHour(stop.hour)} />
            <main className="bg-[#FFF6E9]">
                <section className="relative overflow-hidden pt-24 lg:pt-28" style={{ color: stop.text, background: `linear-gradient(${stop.top} 10%, ${stop.horizon} 78%)` }}>
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 lg:h-28" style={{ background: stop.ground }}>
                        <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: stop.road }} />
                    </div>
                    <div className="relative px-5 sm:px-8 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-x-14 gap-y-10 items-end">
                        <div className="lg:pb-44">
                            <h1 className="font-display leading-[0.98] tracking-[-0.01em] text-[10.8vw] sm:text-7xl lg:text-[min(5.3vw,7rem)]">{project.title}</h1>
                            <p className="mt-5 text-xl sm:text-2xl font-medium leading-snug max-w-[24em]">{study.intro}</p>
                            <div className="mt-7 flex flex-wrap gap-2">
                                {project.embeddable && <LiveSite project={project} />}
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink hover:bg-sun">
                                    Visiter le site
                                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                                    <span className="sr-only">(nouvel onglet)</span>
                                </a>
                            </div>
                        </div>
                        {project.poster && <Billboard src={project.poster} alt={`Page d'accueil de ${project.title}`} />}
                    </div>
                </section>

                <section className="px-5 sm:px-8 py-16 lg:py-28 grid lg:grid-cols-[1fr_1.15fr] gap-x-14 gap-y-6">
                    <h2 className={headingClass}>Le besoin</h2>
                    <div className="space-y-5 text-xl leading-relaxed max-w-[36em]">
                        {study.need.map((text) => <p key={text}>{text}</p>)}
                        <dl className="pt-4 grid sm:grid-cols-2 gap-5 text-base">
                            <div><dt>Mon rôle</dt><dd className="font-bold">{study.role}</dd></div>
                            <div><dt>Technologies</dt><dd className="font-bold">{project.technologies.join(', ')}</dd></div>
                        </dl>
                    </div>
                </section>

                <section className="px-5 sm:px-8 pb-16 lg:pb-28">
                    <h2 className={headingClass}>Ce que j&apos;ai fait</h2>
                    <div className="mt-8 lg:mt-12 grid sm:grid-cols-2 gap-x-14 gap-y-10">
                        {study.work.map((item) => (
                            <div key={item.title} className="max-w-[34em]">
                                <h3 className="font-display text-2xl lg:text-3xl leading-tight">{item.title}</h3>
                                <p className="mt-3 text-lg leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section aria-label="Captures du site" className="px-5 sm:px-8 pb-16 lg:pb-28 grid grid-cols-1 lg:grid-cols-[2.55fr_1fr] gap-6 lg:gap-8">
                    {study.shots.map((shot) => (
                        <figure key={shot.image} className={shot.mobile ? 'mx-auto w-full max-w-[20rem] lg:max-w-none lg:row-span-2 lg:col-start-2 lg:row-start-1' : 'lg:col-start-1'}>
                            <Image src={shot.image} alt={shot.alt} width={shot.mobile ? 780 : 1440} height={shot.mobile ? 1688 : 900} className="w-full h-auto rounded-3xl ring-1 ring-ink/15" />
                            <figcaption className="mt-3 font-semibold">{shot.caption}</figcaption>
                        </figure>
                    ))}
                </section>

                <section className="px-5 sm:px-8 py-16 lg:py-24 bg-night text-white">
                    <h2 className={headingClass}>Le résultat</h2>
                    <dl className="mt-8 lg:mt-12 grid sm:grid-cols-3 gap-x-10 gap-y-8">
                        {study.results.map((result) => (
                            <div key={result.label} className="flex flex-col-reverse justify-end">
                                <dt className="mt-2 text-lg font-medium max-w-[16em]">{result.label}</dt>
                                <dd className="flex flex-wrap items-baseline gap-x-4 font-display">
                                    {result.before && (
                                        <span className="flex items-baseline gap-3 text-3xl lg:text-4xl">
                                            <span className="sr-only">de </span>{result.before}
                                            <ArrowRight className="self-center w-6 h-6 text-sun" aria-label="à" />
                                        </span>
                                    )}
                                    <span className="text-6xl lg:text-8xl leading-none text-sun">{result.value}</span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                    {study.resultsNote && <p className="mt-8 max-w-[46em]">{study.resultsNote}</p>}
                    <p className="mt-12 lg:mt-16 max-w-[34em] text-xl lg:text-2xl leading-relaxed font-medium">{study.lesson}</p>
                </section>

                <div className="grid lg:grid-cols-2">
                    <Link href={`/projets/${next.project.slug}`} className="group flex min-h-[18rem] flex-col justify-end px-5 sm:px-8 py-10" style={{ color: next.stop.text, background: sky(next.stop) }}>
                        <span className="text-lg font-semibold">Prochain arrêt</span>
                        <span className={`${headingClass} flex items-center gap-4`}>
                            {next.project.title}
                            <ArrowRight className="w-10 h-10 shrink-0 transition-transform group-hover:translate-x-2" aria-hidden="true" />
                        </span>
                    </Link>
                    <Link href="/#contact" className="group flex min-h-[18rem] flex-col justify-end px-5 sm:px-8 py-10 bg-sun text-ink">
                        <span className="text-lg font-semibold">Un projet en tête ?</span>
                        <span className={`${headingClass} flex items-center gap-4`}>
                            On en parle
                            <ArrowRight className="w-10 h-10 shrink-0 transition-transform group-hover:translate-x-2" aria-hidden="true" />
                        </span>
                    </Link>
                </div>
            </main>
            <Footer />
        </>
    );
}
