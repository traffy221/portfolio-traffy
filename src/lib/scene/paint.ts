import * as THREE from 'three';

/* Peinture du car : tout est dessiné à la main dans des canvas, comme sur les vrais cars rapides */
export const PAINT = {
    blue: '#1746D1',
    yellow: '#FFC61A',
    red: '#E8272C',
    green: '#0E9F4F',
    white: '#FFFFFF',
    ink: '#17120F',
    glass: '#1B2340',
};

const canvas = (w: number, h: number) => {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    return { el, ctx: el.getContext('2d')! };
};

const toTexture = (el: HTMLCanvasElement) => {
    const texture = new THREE.CanvasTexture(el);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
};

const rosette = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, petals: number, colors: string[]) => {
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < petals; i++) {
        ctx.save();
        ctx.rotate((i / petals) * Math.PI * 2);
        ctx.fillStyle = colors[i % 2];
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.6, r * 0.22, r * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    ctx.fillStyle = colors[2];
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PAINT.white;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
};

const scallops = (ctx: CanvasRenderingContext2D, w: number, y: number, r: number, color: string, down = true) => {
    ctx.fillStyle = color;
    for (let x = r; x < w + r; x += r * 2) {
        ctx.beginPath();
        ctx.arc(x, y, r, down ? 0 : Math.PI, down ? Math.PI : Math.PI * 2);
        ctx.fill();
    }
};

const diamonds = (ctx: CanvasRenderingContext2D, x0: number, x1: number, y: number, s: number, colors: string[]) => {
    let i = 0;
    for (let x = x0; x <= x1; x += s * 2.2) {
        ctx.fillStyle = colors[i++ % colors.length];
        ctx.beginPath();
        ctx.moveTo(x, y - s);
        ctx.lineTo(x + s, y);
        ctx.lineTo(x, y + s);
        ctx.lineTo(x - s, y);
        ctx.fill();
    }
};

/** Flanc, 2048 × 906 : bandeau jaune, vitres, caisse bleue ornée. */
export const paintSide = (font: string) => {
    const W = 2048;
    const H = 906;
    const { el, ctx } = canvas(W, H);
    const split = H * 0.52;

    ctx.fillStyle = PAINT.yellow;
    ctx.fillRect(0, 0, W, split);
    ctx.fillStyle = PAINT.blue;
    ctx.fillRect(0, split, W, H - split);

    // Vitres
    const top = 138;
    const windowH = 240;
    [90, 430, 770, 1110, 1450].forEach((x, i) => {
        const w = 300;
        ctx.fillStyle = PAINT.white;
        ctx.beginPath();
        ctx.roundRect(x - 14, top - 14, w + 28, windowH + 28, 40);
        ctx.fill();
        ctx.fillStyle = PAINT.glass;
        ctx.beginPath();
        ctx.roundRect(x, top, w, windowH, 28);
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(255,255,255,.16)';
        ctx.beginPath();
        ctx.moveTo(x + 60 + i * 12, top);
        ctx.lineTo(x + 150 + i * 12, top);
        ctx.lineTo(x + 50 + i * 12, top + windowH);
        ctx.lineTo(x - 40 + i * 12, top + windowH);
        ctx.fill();
        ctx.fillStyle = PAINT.red;
        ctx.fillRect(x, top, w, 22);
        for (let k = 15; k < w; k += 30) {
            ctx.beginPath();
            ctx.arc(x + k, top + 22, 15, 0, Math.PI);
            ctx.fill();
        }
        ctx.restore();
    });
    // Portière avant
    ctx.fillStyle = PAINT.white;
    ctx.beginPath();
    ctx.roundRect(1776, top - 14, 200, windowH + 28, 40);
    ctx.fill();
    ctx.fillStyle = PAINT.glass;
    ctx.beginPath();
    ctx.roundRect(1790, top, 172, windowH, 28);
    ctx.fill();

    // Bandeau supérieur
    ctx.fillStyle = PAINT.red;
    ctx.fillRect(0, 96, W, 12);
    diamonds(ctx, 60, W, 58, 20, [PAINT.red, PAINT.blue, PAINT.green]);

    // Ceinture
    ctx.fillStyle = PAINT.white;
    ctx.fillRect(0, split - 14, W, 28);
    scallops(ctx, W, split + 14, 22, PAINT.white);
    ctx.fillStyle = PAINT.red;
    ctx.fillRect(0, split - 6, W, 12);

    // Caisse
    const mid = split + 178;
    ctx.fillStyle = PAINT.white;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `150px ${font}`;
    ctx.lineJoin = 'round';
    ctx.lineWidth = 26;
    ctx.strokeStyle = PAINT.red;
    ctx.strokeText('TRAFFY', W / 2, mid - 6, 500);
    ctx.fillText('TRAFFY', W / 2, mid - 6, 500);
    rosette(ctx, 672, mid - 10, 82, 12, [PAINT.yellow, PAINT.white, PAINT.red]);
    rosette(ctx, 1376, mid - 10, 82, 12, [PAINT.yellow, PAINT.white, PAINT.red]);
    rosette(ctx, 70, mid - 20, 78, 10, [PAINT.green, PAINT.yellow, PAINT.red]);
    rosette(ctx, 1950, mid - 20, 78, 10, [PAINT.green, PAINT.yellow, PAINT.red]);

    ctx.fillStyle = PAINT.yellow;
    ctx.fillRect(0, H - 64, W, 64);
    diamonds(ctx, 30, W, H - 32, 20, [PAINT.blue, PAINT.red]);

    // Passages de roues
    ctx.fillStyle = PAINT.ink;
    [0.187, 0.813].forEach((u) => {
        ctx.beginPath();
        ctx.arc(W * u, H + 16, 232, 0, Math.PI * 2);
        ctx.fill();
    });

    return toTexture(el);
};

/** Calandre, 1024 × 620. */
export const paintFront = (font: string) => {
    const { el, ctx } = canvas(1024, 620);
    ctx.fillStyle = PAINT.blue;
    ctx.fillRect(0, 0, 1024, 620);
    ctx.fillStyle = PAINT.white;
    ctx.fillRect(0, 0, 1024, 30);
    scallops(ctx, 1024, 30, 21.3, PAINT.white);
    ctx.fillStyle = PAINT.yellow;
    ctx.beginPath();
    ctx.moveTo(130, 90);
    ctx.lineTo(894, 90);
    ctx.lineTo(512, 560);
    ctx.fill();
    ctx.fillStyle = PAINT.red;
    ctx.beginPath();
    ctx.moveTo(230, 120);
    ctx.lineTo(794, 120);
    ctx.lineTo(512, 470);
    ctx.fill();
    rosette(ctx, 512, 236, 104, 12, [PAINT.yellow, PAINT.white, PAINT.blue]);
    ctx.fillStyle = PAINT.white;
    ctx.beginPath();
    ctx.roundRect(362, 486, 300, 92, 12);
    ctx.fill();
    ctx.fillStyle = PAINT.ink;
    ctx.font = `50px ${font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TH 2026', 512, 534);
    return toTexture(el);
};

export const paintSign = (font: string) => {
    const { el, ctx } = canvas(1024, 190);
    ctx.fillStyle = PAINT.red;
    ctx.fillRect(0, 0, 1024, 190);
    ctx.strokeStyle = PAINT.white;
    ctx.lineWidth = 12;
    ctx.strokeRect(14, 14, 996, 162);
    ctx.fillStyle = PAINT.white;
    ctx.font = `86px ${font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PAPA DAOUDA', 512, 100, 930);
    return toTexture(el);
};

export const paintHub = () => {
    const { el, ctx } = canvas(256, 256);
    ctx.fillStyle = PAINT.yellow;
    ctx.fillRect(0, 0, 256, 256);
    rosette(ctx, 128, 128, 112, 8, [PAINT.red, PAINT.blue, PAINT.white]);
    return toTexture(el);
};

/** Dégradé du faisceau : dense au phare, nul au loin. */
export const paintBeam = () => {
    const { el, ctx } = canvas(4, 256);
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#fff');
    gradient.addColorStop(1, '#000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 4, 256);
    return new THREE.CanvasTexture(el);
};
