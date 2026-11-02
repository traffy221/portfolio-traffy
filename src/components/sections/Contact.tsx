'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Loader2 } from 'lucide-react';

const subjects = [
    'Site web ou application',
    'Plateforme SaaS',
    'Paiements et intégrations API',
    'SEO et performance',
    'Autre demande',
];

const channels = [
    { label: 'WhatsApp', value: '+221 77 744 33 92', href: 'https://wa.me/221777443392?text=Bonjour%20Papa%20Daouda,%20j\'aimerais%20discuter%20d\'un%20projet%20web.', external: true },
    { label: 'Email', value: 'daouda.papan@gmail.com', href: 'mailto:daouda.papan@gmail.com' },
    { label: 'LinkedIn', value: 'Papa Daouda Ndiaye', href: 'https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/', external: true },
    { label: 'GitHub', value: '@traffy221', href: 'https://github.com/traffy221', external: true },
];

const fieldClass = 'w-full bg-transparent border-b-2 border-ink px-0 py-3 text-lg text-ink placeholder:text-ink/70 focus:outline-none focus:border-b-4';
const labelClass = 'block font-mono text-sm uppercase';

const Contact: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('loading');

        const form = e.currentTarget;
        const formData = new FormData(form);
        const formBody = new URLSearchParams();
        formData.forEach((value, key) => {
            formBody.append(key, value.toString());
        });

        try {
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formBody.toString(),
            });

            if (response.ok) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="on-taxi bg-taxi text-ink px-5 sm:px-8 py-20 sm:py-28">
            <h2 className="font-display uppercase leading-[0.86] text-[clamp(88px,20vw,340px)]">On en parle&nbsp;?</h2>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-14">
                <form
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    data-netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="lg:col-span-7 space-y-8"
                >
                    <input type="hidden" name="form-name" value="contact" />
                    <p className="hidden">
                        <label>Ne pas remplir <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                            <label htmlFor="contact-name" className={labelClass}>Nom</label>
                            <input id="contact-name" type="text" name="name" required autoComplete="name" className={fieldClass} />
                        </div>
                        <div>
                            <label htmlFor="contact-email" className={labelClass}>Email</label>
                            <input id="contact-email" type="email" name="email" required autoComplete="email" className={fieldClass} />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="contact-subject" className={labelClass}>Votre besoin</label>
                        <select id="contact-subject" name="subject" required className={`${fieldClass} cursor-pointer`}>
                            {subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="contact-message" className={labelClass}>Votre projet</label>
                        <textarea id="contact-message" name="message" required rows={4} className={`${fieldClass} resize-y`} />
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="min-h-14 px-8 bg-ink text-paper font-semibold flex items-center gap-3 hover:bg-coal disabled:opacity-70 transition-colors"
                        >
                            {status === 'loading' && <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />}
                            {status === 'loading' ? 'Envoi en cours…' : 'Envoyer le message'}
                        </button>
                        <p role="status" className="font-medium">
                            {status === 'success' && 'Message envoyé. Merci, je reviens vers vous rapidement.'}
                            {status === 'error' && 'L\'envoi a échoué. Écrivez-moi directement par email ou WhatsApp.'}
                        </p>
                    </div>
                </form>

                <div className="lg:col-span-4 lg:col-start-9">
                    {channels.map((channel) => (
                        <a
                            key={channel.label}
                            href={channel.href}
                            target={channel.external ? '_blank' : undefined}
                            rel={channel.external ? 'noopener noreferrer' : undefined}
                            className="group flex items-center justify-between gap-4 py-4 border-t-2 border-ink last:border-b-2"
                        >
                            <span className="min-w-0">
                                <span className="block font-mono text-sm uppercase">{channel.label}</span>
                                <span className="block text-lg font-semibold truncate group-hover:underline">{channel.value}</span>
                            </span>
                            <ArrowUpRight className="w-6 h-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
