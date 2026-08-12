'use client';

import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Send, Sparkles, Loader2, CheckCircle2, AlertCircle, Clock, ShieldCheck, MessageSquare, Copy, Check, ExternalLink, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const projectTypes = [
    { label: '🚀 SaaS & Multi-Tenant', value: 'Projet SaaS / Multi-Tenant' },
    { label: '💻 App Web Next.js / React', value: 'Application Web Sur-Mesure' },
    { label: '⚡ Intégration API & WhatsApp', value: 'Intégration APIs / WhatsApp' },
    { label: '📈 Audit SEO & Core Web Vitals', value: 'Audit SEO & Performance' },
    { label: '💬 Consultation & Autre', value: 'Demande de Consultation' },
];

const contactMethods = [
    {
        id: 'email',
        href: "mailto:daouda.papan@gmail.com",
        icon: <Mail className="w-5 h-5" />,
        title: "Email Professionnel",
        value: "daouda.papan@gmail.com",
        subtext: "Réponse sous 2h",
        color: "text-cyan-400",
        border: "group-hover:border-cyan-500/50",
        glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
        bg: "bg-cyan-500/10",
        copyable: true,
        copyValue: "daouda.papan@gmail.com"
    },
    {
        id: 'phone',
        href: "tel:+221777443392",
        icon: <Phone className="w-5 h-5" />,
        title: "Téléphone & WhatsApp Direct",
        value: "+221 77 744 33 92",
        subtext: "Disponible 9h - 19h GMT",
        color: "text-emerald-400",
        border: "group-hover:border-emerald-500/50",
        glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
        bg: "bg-emerald-500/10",
        whatsappUrl: "https://wa.me/221777443392?text=Bonjour%20Papa%20Daouda,%20j'aimerais%20discuter%20d'un%20projet%20web.",
    },
    {
        id: 'linkedin',
        href: "https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/",
        icon: <Linkedin className="w-5 h-5" />,
        title: "LinkedIn",
        value: "Papa Daouda NDIAYE",
        subtext: "Réseau Professionnel",
        color: "text-violet-400",
        border: "group-hover:border-violet-500/50",
        glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
        bg: "bg-violet-500/10",
        external: true
    },
    {
        id: 'github',
        href: "https://github.com/traffy221",
        icon: <Github className="w-5 h-5" />,
        title: "GitHub",
        value: "@traffy221",
        subtext: "Code source & Projets",
        color: "text-[#F0F0F5]",
        border: "group-hover:border-white/40",
        glow: "group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]",
        bg: "bg-white/10",
        external: true
    }
];

const Contact: React.FC = () => {
    const [selectedType, setSelectedType] = useState<string>('Projet SaaS / Multi-Tenant');
    const [subject, setSubject] = useState<string>('Projet SaaS / Multi-Tenant');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [copiedEmail, setCopiedEmail] = useState(false);

    const handleSelectType = (val: string) => {
        setSelectedType(val);
        setSubject(val);
    };

    const handleCopyEmail = (e: React.MouseEvent, email: string) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(email);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
    };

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
                setTimeout(() => setStatus('idle'), 6000);
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-32 px-6 lg:px-12 relative bg-[#050508] overflow-hidden">
            {/* Background Aurora Glows */}
            <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-to-br from-cyan-500/15 via-teal-500/10 to-transparent rounded-full blur-[170px] pointer-events-none aurora-blob-1"></div>
            <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-gradient-to-tl from-violet-600/15 via-purple-500/10 to-transparent rounded-full blur-[170px] pointer-events-none aurora-blob-2"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="w-full mb-16 flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111118] border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)] mb-6">
                        <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                        <span className="text-xs font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold">
                            Démarrons un Projet
                        </span>
                    </div>

                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5] leading-[1.05] tracking-tight mb-6 max-w-4xl">
                        Prenons <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
                            Contact.
                        </span>
                    </h2>

                    <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-lg max-w-2xl leading-relaxed mb-6">
                        Une idée de projet SaaS, une refonte web à forte visibilité ou une question d&apos;architecture technique ? Discutons-en.
                    </p>

                    {/* Live Status Badge */}
                    <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#111118] border border-emerald-500/30 text-xs font-[family-name:var(--font-mono)] text-emerald-400 font-bold shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
                        Ouvert aux nouvelles collaborations (Sénégal &amp; Remote International)
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Interactive Form Box */}
                    <div className="lg:col-span-7 bg-[#111118]/90 backdrop-blur-2xl p-8 sm:p-12 rounded-3xl border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.6)] relative overflow-hidden">
                        {status === 'success' && (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 z-20 bg-[#111118]/98 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center space-y-4">
                                <CheckCircle2 className="w-16 h-16 text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]" />
                                <h3 className="text-3xl font-[family-name:var(--font-heading)] font-extrabold text-white">Message Reçu avec Succès !</h3>
                                <p className="text-[#8888A0] font-[family-name:var(--font-body)] text-sm max-w-sm leading-relaxed">
                                    Merci pour votre prise de contact. Je reviendrai vers vous dans un délai inférieur à 2 heures.
                                </p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-4 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold rounded-xl shadow-lg shadow-cyan-500/20 active:scale-95 transition-transform text-xs uppercase tracking-wider"
                                >
                                    Envoyer un autre message
                                </button>
                            </motion.div>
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

                            {/* Type of Project Quick Pills */}
                            <div className="space-y-3">
                                <label className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold block">
                                    1. Quel est l&apos;objet de votre projet ?
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {projectTypes.map((pt) => {
                                        const isSelected = selectedType === pt.value;
                                        return (
                                            <button
                                                key={pt.value}
                                                type="button"
                                                onClick={() => handleSelectType(pt.value)}
                                                className={`px-4 py-2.5 rounded-xl text-xs font-[family-name:var(--font-mono)] font-bold transition-all duration-300 ${
                                                    isSelected
                                                        ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20 scale-105 border-transparent'
                                                        : 'bg-white/[0.03] border border-white/[0.08] text-[#8888A0] hover:text-white hover:bg-white/[0.06]'
                                                }`}
                                            >
                                                {pt.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Inputs Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold block">
                                        Votre Nom &amp; Prénom *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-[#55556A] focus:outline-none focus:border-cyan-400 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all font-[family-name:var(--font-body)] text-sm"
                                        placeholder="ex: Moussa Ndiaye"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold block">
                                        Votre Adresse Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-[#55556A] focus:outline-none focus:border-cyan-400 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all font-[family-name:var(--font-body)] text-sm"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold block">
                                    Sujet du Message *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    required
                                    className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-[#55556A] focus:outline-none focus:border-cyan-400 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all font-[family-name:var(--font-body)] text-sm"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#8888A0] font-bold block">
                                    Détails du Projet ou Message *
                                </label>
                                <textarea
                                    name="message"
                                    required
                                    rows={5}
                                    className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-[#55556A] focus:outline-none focus:border-cyan-400 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all font-[family-name:var(--font-body)] text-sm resize-none"
                                    placeholder="Expliquez vos objectifs, vos contraintes techniques ou les délais souhaités..."
                                ></textarea>
                            </div>

                            {status === 'error' && (
                                <div className="flex items-center gap-3 text-rose-400 bg-rose-500/10 p-4 rounded-xl border border-rose-500/20 text-xs font-[family-name:var(--font-mono)]">
                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                    <span>Une erreur est survenue lors de l&apos;envoi. Vous pouvez m&apos;écrire directement à daouda.papan@gmail.com</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className="group w-full py-5 bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-500 text-white font-[family-name:var(--font-heading)] font-bold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-3"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span className="text-xs uppercase tracking-widest font-mono">Transmission en cours...</span>
                                    </>
                                ) : (
                                    <>
                                        <span className="text-xs uppercase tracking-widest font-mono">Envoyer le Message Direct</span>
                                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Right Column: Direct Channels & Guarantee Badges */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Direct Contacts Box */}
                        <div className="bg-[#111118]/80 backdrop-blur-xl border border-white/[0.08] p-8 rounded-3xl space-y-6 shadow-xl">
                            <h3 className="text-2xl font-[family-name:var(--font-heading)] font-extrabold text-[#F0F0F5]">
                                Canaux Directs
                            </h3>
                            <div className="space-y-4">
                                {contactMethods.map((method) => (
                                    <div
                                        key={method.id}
                                        className={`group relative flex items-center justify-between p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] ${method.border} ${method.glow} transition-all duration-300`}
                                    >
                                        <a
                                            href={method.href}
                                            target={method.external ? "_blank" : undefined}
                                            rel={method.external ? "noopener noreferrer" : undefined}
                                            className="flex items-center gap-4 flex-1 overflow-hidden"
                                        >
                                            <div className={`w-12 h-12 rounded-2xl ${method.bg} border border-white/[0.08] flex items-center justify-center ${method.color} group-hover:scale-110 transition-transform shrink-0 shadow-lg`}>
                                                {method.icon}
                                            </div>
                                            <div className="overflow-hidden">
                                                <p className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#66667D] font-bold">
                                                    {method.title}
                                                </p>
                                                <p className="text-[#F0F0F5] font-[family-name:var(--font-heading)] font-bold text-sm truncate group-hover:text-cyan-400 transition-colors">
                                                    {method.value}
                                                </p>
                                                <span className="text-[10px] font-[family-name:var(--font-mono)] text-violet-400 block font-semibold">
                                                    {method.subtext}
                                                </span>
                                            </div>
                                        </a>

                                        {/* Action buttons */}
                                        <div className="flex items-center gap-2 pl-2 shrink-0">
                                            {method.copyable && (
                                                <button
                                                    onClick={(e) => handleCopyEmail(e, method.copyValue!)}
                                                    className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#8888A0] hover:text-white hover:bg-white/[0.1] transition-all"
                                                    title="Copier l'adresse email"
                                                >
                                                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                                                </button>
                                            )}
                                            {method.whatsappUrl && (
                                                <a
                                                    href={method.whatsappUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-[family-name:var(--font-mono)] font-bold flex items-center gap-1.5 transition-all"
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5" />
                                                    WhatsApp
                                                </a>
                                            )}
                                            {method.external && (
                                                <a
                                                    href={method.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#8888A0] hover:text-white hover:bg-white/[0.1] transition-all"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Availability Guarantee Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#111118]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/[0.08] text-center space-y-1">
                                <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                                <span className="block text-2xl font-[family-name:var(--font-heading)] font-extrabold text-emerald-400">100%</span>
                                <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase font-bold tracking-widest text-[#66667D] block">Confidentialité &amp; NDA</span>
                            </div>
                            <div className="bg-[#111118]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/[0.08] text-center space-y-1">
                                <Clock className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                                <div className="flex items-center justify-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                    <span className="text-xl font-[family-name:var(--font-heading)] font-extrabold text-white">&lt; 2h</span>
                                </div>
                                <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#66667D] block">Temps de Réponse</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
