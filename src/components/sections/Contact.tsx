'use client';

import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Send, Sparkles, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const contactMethods = [
    {
        href: "mailto:daouda.papan@gmail.com",
        icon: <Mail className="w-6 h-6" />,
        title: "Email",
        value: "daouda.papan@gmail.com",
        gradient: 'from-blue-500 to-cyan-500',
        hoverColor: 'group-hover:text-blue-400'
    },
    {
        href: "tel:+221777443392",
        icon: <Phone className="w-6 h-6" />,
        title: "Téléphone",
        value: "+221 77 744 33 92",
        gradient: 'from-emerald-500 to-teal-500',
        hoverColor: 'group-hover:text-emerald-400'
    },
    {
        href: "https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/",
        icon: <Linkedin className="w-6 h-6" />,
        title: "LinkedIn",
        value: "Profil professionnel",
        gradient: 'from-violet-500 to-purple-500',
        hoverColor: 'group-hover:text-violet-400',
        external: true
    }
];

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
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-24 px-6 relative bg-white overflow-hidden border-t-0">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-200/20 rounded-full blur-[150px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="mb-20">
                    <p className="text-zinc-400 font-mono-tech text-xs font-bold mb-4 tracking-[0.3em] uppercase">Envie de discuter ?</p>
                    <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-zinc-800 mb-6">
                        Prenons <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-indigo-400">Contact</span>
                    </h2>
                    <p className="text-zinc-600 font-body text-lg max-w-2xl leading-relaxed">
                        Je serais ravi d'échanger sur vos projets, vos idées, ou tout simplement faire connaissance autour d'un café virtuel.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Form Section */}
                    <div className="lg:col-span-7 bg-white/70 backdrop-blur-3xl p-10 md:p-14 rounded-[3rem] relative overflow-hidden group border border-stone-200 shadow-xl">
                        {status === 'success' && (
                            <div className="absolute inset-0 z-20 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in-up">
                                <CheckCircle className="w-20 h-20 text-emerald-400 mb-6 shadow-sm rounded-full" />
                                <h3 className="text-3xl font-heading font-bold text-zinc-800 mb-4">Message Transmis</h3>
                                <p className="text-zinc-600 font-body text-lg max-w-sm">J'ai bien reçu votre message. Je vous réponds très vite (sous 24h) !</p>
                                <button 
                                    onClick={() => setStatus('idle')}
                                    className="mt-10 px-10 py-4 bg-zinc-900 text-white font-heading font-bold rounded-full transition-all hover:bg-rose-500 hover:shadow-lg active:scale-95"
                                >
                                    Nouveau Message
                                </button>
                            </div>
                        )}

                        <form
                            name="contact"
                            method="POST"
                            data-netlify="true"
                            data-netlify-honeypot="bot-field"
                            onSubmit={handleSubmit}
                            className="space-y-8"
                        >
                            <input type="hidden" name="form-name" value="contact" />
                            <p className="hidden">
                                <label><input name="bot-field" /></label>
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500 ml-4 font-bold">Identification</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-3xl text-zinc-800 focus:outline-none focus:border-rose-300 focus:bg-white focus:shadow-[0_0_20px_rgba(251,113,133,0.1)] transition-all font-body"
                                        placeholder="Votre nom"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500 ml-4 font-bold">Canal de réponse</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-3xl text-zinc-800 focus:outline-none focus:border-rose-300 focus:bg-white focus:shadow-[0_0_20px_rgba(251,113,133,0.1)] transition-all font-body"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500 ml-4 font-bold">De quoi voulez-vous parler ?</label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-3xl text-zinc-800 focus:outline-none focus:border-rose-300 focus:bg-white focus:shadow-[0_0_20px_rgba(251,113,133,0.1)] transition-all font-body"
                                    placeholder="Sujet de votre projet"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500 ml-4 font-bold">Racontez-moi tout...</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={5}
                                    className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-3xl text-zinc-800 focus:outline-none focus:border-rose-300 focus:bg-white focus:shadow-[0_0_20px_rgba(251,113,133,0.1)] transition-all font-body resize-none"
                                    placeholder="Décrivez vos besoins..."
                                ></textarea>
                            </div>

                            {status === 'error' && (
                                <div className="flex items-center gap-3 text-rose-400 bg-rose-400/10 p-4 rounded-2xl border border-rose-400/20">
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    <p className="text-sm font-body">Échec de transmission. Vérifiez votre connexion.</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className="group w-full py-5 bg-zinc-900 hover:bg-rose-500 text-white font-heading font-medium rounded-full transition-all duration-300 shadow-xl shadow-zinc-900/10 hover:shadow-rose-500/20 active:scale-95 flex items-center justify-center gap-4 overflow-hidden relative"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />
                                        <span>INITIALISATION...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>ENVOYER LE MESSAGE</span>
                                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div className="bg-stone-50 border border-stone-200 p-10 rounded-[3rem] shadow-sm flex-grow">
                            <h3 className="text-2xl font-heading font-bold text-zinc-800 mb-8">Canaux Directs</h3>
                            <div className="space-y-5">
                                {contactMethods.map((method, i) => (
                                    <a
                                        key={i}
                                        href={method.href}
                                        target={method.external ? "_blank" : undefined}
                                        rel={method.external ? "noopener noreferrer" : undefined}
                                        className="flex items-center gap-6 p-5 rounded-[2rem] bg-white border border-stone-100 hover:border-amber-200 shadow-sm hover:shadow-md transition-all group"
                                    >
                                        <div className="w-14 h-14 rounded-[1.25rem] bg-stone-50 flex items-center justify-center text-zinc-400 group-hover:text-rose-500 group-hover:scale-110 group-hover:rotate-6 transition-all border border-stone-100 shadow-sm">
                                            {method.icon}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500 font-bold mb-1">{method.title}</p>
                                            <p className="text-zinc-800 font-body font-bold text-sm tracking-tight group-hover:text-rose-600 transition-colors">{method.value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Status Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-8 rounded-[2.5rem] border border-stone-200 shadow-sm flex flex-col justify-center items-center text-center">
                                <span className="block text-3xl font-heading font-bold text-emerald-500 mb-1">100%</span>
                                <span className="text-[10px] font-mono-tech uppercase font-bold tracking-widest text-zinc-400">Disponibilité</span>
                            </div>
                            <div className="bg-white p-8 rounded-[2.5rem] border border-stone-200 shadow-sm flex flex-col justify-center items-center text-center">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)] animate-pulse"></div>
                                    <span className="text-[10px] font-mono-tech uppercase tracking-widest font-bold text-zinc-800">Online</span>
                                </div>
                                <span className="text-xs text-zinc-500 font-body">Réponse {'<'} 24h</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
