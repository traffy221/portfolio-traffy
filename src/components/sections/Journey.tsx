import React from 'react';
import { experienceData } from '@/lib/experience-data';
import { educationData } from '@/lib/education-data';

const Journey: React.FC = () => {
    return (
        <section id="parcours" className="bg-ink px-5 sm:px-8 py-20 sm:py-28">
            <h2 className="font-display uppercase leading-[0.9] text-[clamp(72px,15vw,250px)]">Parcours</h2>

            <div className="mt-12 border-t border-paper">
                {experienceData.map((experience) => (
                    <div
                        key={`${experience.company}-${experience.period}`}
                        className="group grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-2 py-6 border-b border-line hover:border-taxi transition-colors"
                    >
                        <p className="lg:col-span-3 font-display uppercase text-3xl lg:text-4xl leading-none text-taxi">{experience.period}</p>
                        <div className="lg:col-span-4">
                            <h3 className="text-xl font-semibold">{experience.role}</h3>
                            <p className="mt-1 text-muted">{experience.company} · {experience.location}</p>
                        </div>
                        <p className="lg:col-span-5 leading-relaxed">{experience.summary}</p>
                    </div>
                ))}
            </div>

            <h3 className="mt-16 font-mono text-sm uppercase text-taxi">Formation</h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8">
                {educationData.map((education) => (
                    <div key={education.degree} className="pt-4 border-t border-line">
                        <p className="font-display uppercase text-3xl leading-none">{education.period}</p>
                        <h4 className="mt-3 text-xl font-semibold">{education.degree}</h4>
                        <p className="mt-1 text-muted">{education.institution}, {education.location}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Journey;
