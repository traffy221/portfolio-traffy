'use client';

import React, { useEffect, useRef } from 'react';
import { heroStop, momentAt, toCss } from '@/lib/journey-stops';
import type { World } from '@/lib/scene/world';

/* Deux coups de klaxon, synthétisés : aucun fichier audio à charger */
const playHorn = (audio: AudioContext) => {
    [0, 0.2].forEach((delay) => {
        [392, 494].forEach((frequency) => {
            const start = audio.currentTime + delay;
            const oscillator = audio.createOscillator();
            const gain = audio.createGain();
            oscillator.type = 'sawtooth';
            oscillator.frequency.value = frequency;
            gain.gain.setValueAtTime(0, start);
            gain.gain.linearRampToValueAtTime(0.05, start + 0.02);
            gain.gain.setValueAtTime(0.05, start + 0.12);
            gain.gain.linearRampToValueAtTime(0, start + 0.17);
            oscillator.connect(gain).connect(audio.destination);
            oscillator.start(start);
            oscillator.stop(start + 0.18);
        });
    });
};

/* Étoiles fixes : la même suite à chaque rendu, serveur compris */
const stars = Array.from({ length: 90 }, (_, i) => [(i * 61.8) % 100, (i * 37.7) % 58, i % 7 === 0 ? 1.8 : 1]);

export const HONK_EVENT = 'car-rapide:klaxon';

/* Le monde 3D reste fixe derrière la page ; le défilement fait rouler le car d'un arrêt à l'autre. */
const SceneBackdrop: React.FC = () => {
    const stageRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const nameRef = useRef<HTMLHeadingElement>(null);
    const skyRef = useRef<HTMLDivElement>(null);
    const sunRef = useRef<HTMLDivElement>(null);
    const moonRef = useRef<HTMLDivElement>(null);
    const nightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stage = stageRef.current;
        const canvas = canvasRef.current;
        const name = nameRef.current;
        const sun = sunRef.current;
        const moon = moonRef.current;
        const nightSky = nightRef.current;
        const skyStrip = skyRef.current;
        if (!stage || !canvas || !name || !sun || !moon || !nightSky || !skyStrip) return;

        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const stops = [...document.querySelectorAll<HTMLElement>('[data-stop]')];
        const covers = [...document.querySelectorAll<HTMLElement>('[data-covers-scene]')];
        const pointer = { x: 0, y: 0 };
        let anchors: number[] = [];
        let world: World | null = null;
        let audio: AudioContext | null = null;
        let frame = 0;
        let last = 0;
        let shown = 0;
        let horizon = 0.6;
        let lastSky = '';
        let isDisposed = false;
        const clock = document.getElementById('journey-clock');

        const measure = () => {
            const height = window.innerHeight;
            anchors = stops.map((stop) => {
                const rect = stop.getBoundingClientRect();
                return Math.max(0, rect.top + window.scrollY + Math.min(rect.height, height) / 2 - height / 2);
            });
            world?.resize(stage.clientWidth, stage.clientHeight);
        };

        // Position dans le trajet, avec un palier à chaque arrêt pour laisser le temps de lire
        const locate = () => {
            const y = window.scrollY;
            const next = anchors.findIndex((anchor) => anchor > y);
            if (next === -1) return anchors.length - 1;
            if (next === 0) return 0;
            const t = (y - anchors[next - 1]) / (anchors[next] - anchors[next - 1]);
            const held = Math.min(1, Math.max(0, (t - 0.16) / 0.68));
            return next - 1 + held * held * (3 - 2 * held);
        };

        const setSky = (position: number, horizon: number) => {
            const moment = momentAt(position);
            const line = horizon * 100;
            const sky = `linear-gradient(${toCss(moment.top)} ${(line * 0.35).toFixed(1)}%, ${toCss(moment.horizon)} ${line.toFixed(1)}%)`;
            if (sky !== lastSky) skyStrip.style.background = lastSky = sky;
            sun.style.backgroundColor = toCss(moment.sun);
            sun.style.transform = `translate(${(moment.sunX * stage.clientWidth).toFixed(1)}px, ${(horizon * (1 - moment.sunHeight) * stage.clientHeight).toFixed(1)}px) translate(-50%, -50%)`;
            const dark = Math.max(0, (moment.night - 0.3) / 0.7);
            sun.style.opacity = (1 - dark).toFixed(3);
            nightSky.style.opacity = dark.toFixed(3);
            moon.style.transform = `translateY(${((1 - dark) * 30).toFixed(1)}svh)`;
            const minutes = Math.round((moment.hour % 24) * 12) * 5;
            const time = `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')} h ${String(minutes % 60).padStart(2, '0')}`;
            if (clock && clock.textContent !== time) clock.textContent = time;
        };

        const loop = (now: number) => {
            frame = requestAnimationFrame(loop);
            const delta = Math.min((now - last) / 1000, 0.05);
            last = now;

            // Rien à dessiner quand une section opaque recouvre tout l'écran
            const isCovered = covers.some((cover) => {
                const rect = cover.getBoundingClientRect();
                return rect.top <= 0 && rect.bottom >= window.innerHeight;
            });
            clock?.classList.toggle('invisible', isCovered);
            if (isCovered) return;

            const target = still ? Math.round(locate()) : locate();
            shown = still ? target : shown + (target - shown) * (1 - Math.exp(-delta * 5.5));
            // Le nom fait partie du paysage : le car le dépasse
            name.style.transform = `translate3d(${-shown * 260}vw, 0, 0)`;
            name.style.visibility = shown > 0.6 ? 'hidden' : 'visible';
            horizon = world?.render(target, pointer, delta) ?? horizon;
            setSky(shown, horizon);
        };

        const honk = () => {
            audio ??= new AudioContext();
            void audio.resume();
            playHorn(audio);
            world?.honk();
        };
        const onPointer = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
        };
        const onClick = (e: MouseEvent) => {
            const target = e.target as Element;
            if (target.closest('a, button, input, select, textarea, label, dialog, [data-covers-scene], header')) return;
            if (window.getSelection()?.toString()) return;
            if (world?.hits((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2)) honk();
        };

        const start = async () => {
            try {
                const family = getComputedStyle(name).fontFamily;
                const [{ createWorld }] = await Promise.all([
                    import('@/lib/scene/world'),
                    document.fonts.load(`100px ${family}`, 'TRAFFY').catch(() => null),
                ]);
                if (isDisposed) return;
                world = createWorld(canvas, family, still);
                measure();
                canvas.style.opacity = '1';
            } catch {
                // Sans WebGL, les captures des projets s'affichent dans la page
                document.documentElement.dataset.scene = 'off';
            }
        };

        measure();
        last = performance.now();
        shown = locate();
        frame = requestAnimationFrame(loop);
        void start();

        const observer = new ResizeObserver(measure);
        observer.observe(document.body);
        window.addEventListener('resize', measure);
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('click', onClick);
        window.addEventListener(HONK_EVENT, honk);

        return () => {
            isDisposed = true;
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener('resize', measure);
            window.removeEventListener('pointermove', onPointer);
            window.removeEventListener('click', onClick);
            window.removeEventListener(HONK_EVENT, honk);
            world?.dispose();
            void audio?.close();
        };
    }, []);

    return (
        <div className="absolute inset-0">
            <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
                {/* Une bande de 2 px étirée par le compositeur : repeindre le ciel ne coûte presque rien */}
                <div ref={skyRef} aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 origin-left scale-x-[5000] will-change-transform" style={{ background: `linear-gradient(${heroStop.top} 21%, ${heroStop.horizon} 60%)` }} />
                <div ref={nightRef} aria-hidden="true" className="absolute inset-0 opacity-0">
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                        {stars.map(([x, y, r], i) => <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} fill="#fff" opacity={0.35 + (i % 4) * 0.2} />)}
                    </svg>
                    <div ref={moonRef} className="absolute right-[7%] top-[11%] w-[9svh] h-[9svh] rounded-full bg-[#FFF3CF]" />
                </div>
                <div ref={sunRef} aria-hidden="true" className="absolute left-0 top-0 w-[34svh] h-[34svh] rounded-full -translate-x-full" style={{ backgroundColor: heroStop.sun }} />
                <h1 ref={nameRef} className="absolute inset-x-0 top-20 sm:top-[5.5rem] px-5 sm:px-8 font-display text-white leading-none tracking-[-0.01em] text-[21vw] sm:text-[min(13.8vw,26svh)]">
                    <span className="block hero-rise">Papa <br className="sm:hidden" />Daouda</span>
                    <span className="block hero-rise" style={{ animationDelay: '0.1s' }}>Ndiaye</span>
                </h1>
                <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
            </div>
        </div>
    );
};

export default SceneBackdrop;
