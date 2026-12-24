'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Loader2, Mail, MessageCircle, Phone, User } from 'lucide-react';
import Motif, { type MotifName } from '@/components/ui/Motif';
import { contactStop } from '@/lib/journey-stops';

/* Chaque besoin reprend l'ornement et la couleur du service correspondant */
const needs: { value: string; motif: MotifName; colors: [string, string, string]; checked: string }[] = [
    { value: 'Site web ou application', motif: 'rosace', colors: ['#FFC24B', '#F0602F', '#5E2660'], checked: 'peer-checked:bg-[#FFD9C4]' },
    { value: 'Plateforme SaaS', motif: 'losanges', colors: ['#5E2660', '#FFC24B', '#F0602F'], checked: 'peer-checked:bg-[#E9D3EA]' },
    { value: 'Paiements et intégrations API', motif: 'soleil', colors: ['#FFC24B', '#52B4EE', '#F0602F'], checked: 'peer-checked:bg-[#CDEAFB]' },
    { value: 'SEO et performance', motif: 'vagues', colors: ['#F0602F', '#5E2660', '#FFC3A6'], checked: 'peer-checked:bg-[#FFDCCB]' },
    { value: 'Autre demande', motif: 'etoile', colors: ['#52B4EE', '#FFFFFF', '#5E2660'], checked: 'peer-checked:bg-[#FFE7B0]' },
];

const channels = [
    { label: 'WhatsApp', value: '+221 77 744 33 92', href: 'https://wa.me/221777443392?text=Bonjour%20Papa%20Daouda,%20j\'aimerais%20discuter%20d\'un%20projet%20web.', external: true },
    { label: 'Email', value: 'daouda.papan@gmail.com', href: 'mailto:daouda.papan@gmail.com' },
    { label: 'LinkedIn', value: 'Papa Daouda Ndiaye', href: 'https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/', external: true },
    { label: 'GitHub', value: '@traffy221', href: 'https://github.com/traffy221', external: true },
];

type Field = 'name' | 'email' | 'phone' | 'message';
type Errors = Partial<Record<Field, string>>;

const WHATSAPP = '221777443392';

const read = (form: HTMLFormElement, field: string) => String(new FormData(form).get(field) ?? '').trim();

const validate = (form: HTMLFormElement, fields: Field[]): Errors => {
    const errors: Errors = {};
    if (fields.includes('name') && !read(form, 'name')) errors.name = 'Indiquez votre nom.';
    if (fields.includes('email')) {
        const input = form.elements.namedItem('email') as HTMLInputElement;
        if (!read(form, 'email')) errors.email = 'Indiquez votre email pour que je puisse répondre.';
        else if (!input.validity.valid) errors.email = 'Cette adresse semble incomplète. Exemple : nom@domaine.com';
    }
    const phone = read(form, 'phone');
    if (fields.includes('phone') && phone && (/[^\d\s+().-]/.test(phone) || phone.replace(/\D/g, '').length < 8)) {
        errors.phone = 'Ce numéro semble incomplet. Exemple : 77 123 45 67';
    }
    if (fields.includes('message') && !read(form, 'message')) errors.message = 'Décrivez votre projet en une phrase ou deux.';
    return errors;
};

const fieldClass = 'mt-1.5 block w-full rounded-2xl border-2 border-ink/50 bg-white px-4 py-3 text-lg text-ink transition-colors hover:border-ink/60 focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink aria-[invalid=true]:border-[#B3202C] aria-[invalid=true]:ring-[#B3202C]';
const labelClass = 'block font-bold';

const FieldError: React.FC<{ id: string; children?: string }> = ({ id, children }) => (
    <p id={id} className="mt-1.5 font-semibold text-[#B3202C] empty:hidden">{children}</p>
);

const Contact: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errors, setErrors] = useState<Errors>({});

    /** Affiche les erreurs et place le curseur sur la première. */
    const check = (form: HTMLFormElement, fields: Field[]) => {
        const found = validate(form, fields);
        setErrors(found);
        const first = fields.find((field) => found[field]);
        if (first) (form.elements.namedItem(first) as HTMLElement).focus();
        return !first;
    };

    const clearError = (e: React.FormEvent<HTMLFormElement>) => {
        const { name } = e.target as HTMLInputElement;
        setErrors((current) => (current[name as Field] ? { ...current, [name]: undefined } : current));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (!check(form, ['name', 'email', 'phone', 'message'])) return;
        setStatus('loading');

        const body = new URLSearchParams();
        new FormData(form).forEach((value, key) => body.append(key, value.toString()));
        try {
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: body.toString(),
            });
            setStatus(response.ok ? 'success' : 'error');
        } catch {
            setStatus('error');
        }
    };

    const sendByWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
        const form = e.currentTarget.form;
        if (!form || !check(form, ['name', 'message'])) return;
        const text = `Bonjour, je suis ${read(form, 'name')}.\nBesoin : ${read(form, 'subject')}\n\n${read(form, 'message')}`;
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    };

    return (
        <section id="contact" data-stop className="relative pt-[58svh] lg:pt-24 lg:min-h-[115svh]" style={{ color: contactStop.text }}>
            <h2 className="relative px-5 sm:px-8 lg:pl-0 lg:ml-[44%] font-display text-white leading-[0.98] tracking-[-0.01em] text-[clamp(2.8rem,6.2vw,7rem)]">On en <span className="whitespace-nowrap">parle ?</span></h2>

            <div className="relative mt-6 px-3 pb-3 sm:px-8 sm:pb-8 lg:pl-0 lg:ml-[44%] lg:pb-16 text-ink">
                <div className="ticket-body rounded-t-[2rem] bg-[#FFF6E9] p-5 sm:p-8">
                    {status === 'success' ? (
                        <div role="status" className="py-10 sm:py-16">
                            <span className="grid place-items-center w-16 h-16 rounded-full bg-sunset text-ink"><Check className="w-9 h-9" strokeWidth={3} aria-hidden="true" /></span>
                            <p className="mt-6 font-display text-4xl sm:text-5xl">C&apos;est bien parti !</p>
                            <p className="mt-3 text-lg max-w-[30em]">Votre message est envoyé. Je le lis et je vous réponds par email.</p>
                            <button type="button" onClick={() => setStatus('idle')} className="btn mt-8 min-h-12 px-6 bg-ink text-white hover:bg-dusk">Écrire un autre message</button>
                        </div>
                    ) : (
                        <form
                            name="contact"
                            method="POST"
                            data-netlify="true"
                            data-netlify-honeypot="bot-field"
                            noValidate
                            onSubmit={handleSubmit}
                            onInput={clearError}
                            className="space-y-6"
                        >
                            <fieldset>
                                <legend className={labelClass}>De quoi avez-vous besoin&nbsp;?</legend>
                                <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                                    {needs.map((need, i) => (
                                        <label key={need.value} className="group cursor-pointer last:col-span-2 sm:last:col-span-1">
                                            <input type="radio" name="subject" value={need.value} defaultChecked={i === 0} className="peer sr-only" />
                                            <span className={`need-card relative flex h-full flex-col items-center gap-2.5 rounded-3xl bg-white px-2 pt-4 pb-3.5 text-center font-semibold leading-tight ring-1 ring-inset ring-ink/15 hover:ring-2 hover:ring-ink/60 peer-checked:ring-[3px] peer-checked:ring-ink peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sunset ${need.checked}`}>
                                                <Motif name={need.motif} colors={need.colors} className="need-motif w-16 h-16" />
                                                <span className="flex flex-1 items-center text-balance">{need.value}</span>
                                                <Check className="need-check absolute -top-1.5 -right-1.5 w-7 h-7 p-1.5 rounded-full bg-ink text-white" strokeWidth={4} aria-hidden="true" />
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-6">
                                <div className="sm:col-span-2">
                                    <label htmlFor="contact-name" className={labelClass}>Votre nom</label>
                                    <div className="relative">
                                        <input id="contact-name" type="text" name="name" required autoComplete="name" aria-invalid={!!errors.name} aria-describedby="contact-name-error" placeholder="Awa Diop" className={`${fieldClass} pl-12 placeholder:text-ink/60`} />
                                        <User className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <FieldError id="contact-name-error">{errors.name}</FieldError>
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className={labelClass}>Votre email</label>
                                    <div className="relative">
                                        <input id="contact-email" type="email" name="email" required autoComplete="email" aria-invalid={!!errors.email} aria-describedby="contact-email-error" placeholder="nom@exemple.com" className={`${fieldClass} pl-12 placeholder:text-ink/60`} />
                                        <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <FieldError id="contact-email-error">{errors.email}</FieldError>
                                </div>
                                <div>
                                    <label htmlFor="contact-phone" className={labelClass}>Votre téléphone <span className="font-normal">(facultatif)</span></label>
                                    <div className="relative">
                                        <input id="contact-phone" type="tel" name="phone" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="contact-phone-error" placeholder="77 123 45 67" className={`${fieldClass} pl-12 placeholder:text-ink/60`} />
                                        <Phone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <FieldError id="contact-phone-error">{errors.phone}</FieldError>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="contact-message" className={labelClass}>Votre projet</label>
                                <textarea id="contact-message" name="message" required rows={4} aria-invalid={!!errors.message} aria-describedby="contact-message-help contact-message-error" className={`${fieldClass} resize-y`} />
                                <p id="contact-message-help" className="mt-1.5 text-ink/75">L&apos;idée, l&apos;échéance, le budget si vous l&apos;avez.</p>
                                <FieldError id="contact-message-error">{errors.message}</FieldError>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-2">
                                <button type="submit" disabled={status === 'loading'} className="btn justify-center min-h-14 px-8 bg-sunset text-ink text-lg font-bold hover:bg-ink hover:text-white disabled:opacity-70">
                                    {status === 'loading' && <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />}
                                    {status === 'loading' ? 'Envoi en cours…' : 'Envoyer le message'}
                                </button>
                                <button type="button" onClick={sendByWhatsApp} className="btn justify-center min-h-14 px-6 bg-ink text-white hover:bg-dusk">
                                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                                    Envoyer par WhatsApp
                                </button>
                            </div>
                            <p role="status" className="font-semibold text-[#B3202C] empty:hidden">
                                {status === 'error' && 'L\'envoi a échoué. Votre texte est toujours là : réessayez, ou envoyez-le par WhatsApp.'}
                            </p>
                            <input type="hidden" name="form-name" value="contact" />
                            <p className="hidden">
                                <label>Ne pas remplir <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
                            </p>
                        </form>
                    )}
                </div>

                <div className="ticket-stub rounded-b-[2rem] bg-sun px-5 sm:px-8 py-5">
                    <div className="border-t-[3px] border-dotted border-ink/50 -mt-5 mx-2 mb-4" aria-hidden="true" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                        {channels.map((channel) => (
                            <a
                                key={channel.label}
                                href={channel.href}
                                target={channel.external ? '_blank' : undefined}
                                rel={channel.external ? 'noopener noreferrer' : undefined}
                                className="group flex min-h-12 items-center justify-between gap-4 py-2"
                            >
                                <span className="min-w-0">
                                    <span className="block text-sm">{channel.label}</span>
                                    <span className="block font-bold truncate group-hover:underline">{channel.value}</span>
                                </span>
                                <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
