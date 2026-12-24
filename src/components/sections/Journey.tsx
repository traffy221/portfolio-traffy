import React from 'react';
import { educationData } from '@/lib/education-data';
import { experienceData } from '@/lib/experience-data';

/* Le parcours, dessiné comme une ligne de bus */
const Journey: React.FC = () => (
    <section id="parcours" data-covers-scene className="relative bg-night text-white px-5 sm:px-8 pt-16 pb-20 sm:pb-28">
        <h2 className="font-display leading-[0.98] tracking-[-0.01em] text-[clamp(3rem,10vw,10rem)]">Parcours</h2>

        <ol className="route relative mt-10 sm:mt-14">
            <span className="route-line" aria-hidden="true" />
            {experienceData.map((experience, i) => (
                <li key={`${experience.company}-${experience.period}`} className="relative pl-14 sm:pl-20 pb-10 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_1.5fr] gap-x-10 gap-y-1">
                    <span className={`route-stop ${i === 0 ? 'route-stop-current' : ''}`} aria-hidden="true" />
                    <p className="text-lg font-semibold pt-1">{experience.period}</p>
                    <div>
                        <h3 className="font-display text-2xl leading-tight">{experience.role}</h3>
                        <p className="mt-1 font-medium">{experience.company}, {experience.location}</p>
                    </div>
                    <p className="text-lg leading-relaxed">{experience.summary}</p>
                </li>
            ))}
            {educationData.map((education) => (
                <li key={education.degree} className="relative pl-14 sm:pl-20 pb-10 last:pb-0 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_1.5fr] gap-x-10 gap-y-1">
                    <span className="route-stop route-stop-school" aria-hidden="true" />
                    <p className="text-lg font-semibold pt-1">{education.period}</p>
                    <div>
                        <h3 className="font-display text-2xl leading-tight">{education.degree}</h3>
                        <p className="mt-1 font-medium">{education.institution}, {education.location}</p>
                    </div>
                </li>
            ))}
        </ol>
    </section>
);

export default Journey;
