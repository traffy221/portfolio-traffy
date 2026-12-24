/* Le trajet dure une journée : départ au couchant, nuit, aube, midi, puis retour au couchant.
   Toutes les couleurs du site viennent de ces lumières. */

const INK = '#1B1226';
const WHITE = '#FFFFFF';

export interface Stop {
    /** Heure du jour, continue d'un arrêt à l'autre (24 = minuit). */
    hour: number;
    text: string;
    top: string;
    horizon: string;
    ground: string;
    road: string;
    trunk: string;
    leaves: string;
    light: string;
    /** Hauteur du soleil : 0 à l'horizon, 1 en haut de l'écran, négatif sous l'horizon. */
    sunHeight: number;
    /** Position horizontale du soleil, en part de la largeur. */
    sunX: number;
    sun: string;
    night: number;
}

const sunset: Stop = {
    hour: 18.75, text: WHITE,
    top: '#A81F33', horizon: '#F07A32', ground: '#B9362F', road: '#8E2733', trunk: '#8C2A35', leaves: '#A8303A',
    light: '#FFD9A8', sunHeight: 0.02, sunX: 0.3, sun: '#DB3B2C', night: 0,
};

export const heroStop: Stop = sunset;
export const contactStop: Stop = { ...sunset, hour: 42.75 };

/** Dans l'ordre de projectsData. */
export const projectStops: Stop[] = [
    {   // crépuscule
        hour: 19.75, text: WHITE,
        top: '#3B1F63', horizon: '#A83A70', ground: '#5E2660', road: '#43194F', trunk: '#4A1E56', leaves: '#6B2A6A',
        light: '#FFC2C8', sunHeight: -0.4, sunX: 0.24, sun: '#FF8F6B', night: 0.35,
    },
    {   // nuit
        hour: 23, text: WHITE,
        top: '#0A0D2E', horizon: '#2B2C73', ground: '#181A4B', road: '#0F1036', trunk: '#20215A', leaves: '#292B6B',
        light: '#B9C4FF', sunHeight: -0.6, sunX: 0.2, sun: '#FF8F6B', night: 1,
    },
    {   // aube
        hour: 30.25, text: INK,
        top: '#8FB2EE', horizon: '#FFC3A6', ground: '#E8967A', road: '#C9705F', trunk: '#C66F62', leaves: '#D9826B',
        light: '#FFE1D2', sunHeight: 0.06, sunX: 0.5, sun: '#FFF0C9', night: 0,
    },
    {   // matin
        hour: 33, text: INK,
        top: '#6CC6E4', horizon: '#FFE6B8', ground: '#EDB56A', road: '#CF8E4C', trunk: '#C9854B', leaves: '#8FB56B',
        light: '#FFF3DC', sunHeight: 0.5, sunX: 0.62, sun: '#FFF6D6', night: 0,
    },
    {   // midi
        hour: 37, text: INK,
        top: '#3FA9EC', horizon: '#C9EDF6', ground: '#EBC67F', road: '#CDA05C', trunk: '#B98A54', leaves: '#6FAE68',
        light: '#FFFFFF', sunHeight: 0.8, sunX: 0.5, sun: '#FFFFFF', night: 0,
    },
    {   // fin d'après-midi
        hour: 40.5, text: INK,
        top: '#FFB53F', horizon: '#FFE392', ground: '#DE8B3A', road: '#BB6A2E', trunk: '#A95E30', leaves: '#A98A35',
        light: '#FFE6B0', sunHeight: 0.42, sunX: 0.62, sun: '#FFF8DC', night: 0,
    },
];

export const allStops: Stop[] = [heroStop, ...projectStops, contactStop];

type Rgb = [number, number, number];
const COLOR_KEYS = ['top', 'horizon', 'ground', 'road', 'trunk', 'leaves', 'light', 'sun'] as const;
type ColorKey = (typeof COLOR_KEYS)[number];

export type Moment = Record<ColorKey, Rgb> & { hour: number; sunHeight: number; sunX: number; night: number };

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
const parse = (hex: string) => [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255)) as Rgb;
const linearStops = allStops.map((stop) => Object.fromEntries(COLOR_KEYS.map((key) => [key, parse(stop[key])])) as Record<ColorKey, Rgb>);

/** Lumière à une position du trajet. Couleurs en sRGB, de 0 à 1. */
export const momentAt = (position: number): Moment => {
    const from = Math.min(Math.max(Math.floor(position), 0), allStops.length - 2);
    const t = Math.min(1, Math.max(0, position - from));
    const mix = (a: number, b: number) => a + (b - a) * t;
    const a = allStops[from];
    const b = allStops[from + 1];
    const colors = Object.fromEntries(COLOR_KEYS.map((key) => [
        key,
        linearStops[from][key].map((value, i) => toSrgb(mix(value, linearStops[from + 1][key][i]))),
    ])) as Record<ColorKey, Rgb>;
    return {
        ...colors,
        hour: mix(a.hour, b.hour),
        sunHeight: mix(a.sunHeight, b.sunHeight),
        sunX: mix(a.sunX, b.sunX),
        night: mix(a.night, b.night),
    };
};

/** 18.75 devient « 18 h 45 », arrondi à cinq minutes. */
export const formatHour = (hour: number) => {
    const minutes = Math.round((hour % 24) * 12) * 5;
    return `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')} h ${String(minutes % 60).padStart(2, '0')}`;
};

export const toCss = (color: Rgb) => `rgb(${color.map((c) => Math.round(c * 255)).join(' ')})`;
