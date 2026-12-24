// Reprend la capture de chaque site de projet : npm run captures
// Une image n'est remplacée que si le site a visiblement changé.
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import { projectsData } from '../src/lib/projects-data.ts';

const WIDTH = 1440;
const HEIGHT = 900;
const SETTLE = 9000;        // laisse finir les animations d'entrée
const MIN_CHANGE = 0.02;    // part de différence à partir de laquelle on remplace
const MIN_DETAIL = 6;       // sous ce contraste, la page est considérée comme vide

const chromePath = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((path) => path && existsSync(path));
if (!chromePath) throw new Error('Chrome est introuvable : indiquez son chemin dans CHROME_PATH.');

const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });

/* Compare deux images dans le navigateur, sans dépendance de traitement d'image */
const compare = async (before, after) => {
    const page = await browser.newPage();
    try {
        return await page.evaluate(async (sources) => {
            const read = async (source) => {
                const image = new Image();
                image.src = `data:image/webp;base64,${source}`;
                await image.decode();
                const canvas = document.createElement('canvas');
                canvas.width = 144;
                canvas.height = 90;
                const context = canvas.getContext('2d');
                context.drawImage(image, 0, 0, 144, 90);
                return context.getImageData(0, 0, 144, 90).data;
            };
            const next = await read(sources.after);
            const color = next.filter((_, i) => i % 4 !== 3);
            const average = color.reduce((sum, value) => sum + value, 0) / color.length;
            const detail = Math.sqrt(color.reduce((sum, value) => sum + (value - average) ** 2, 0) / color.length);
            if (!sources.before) return { change: 1, detail };
            const previous = await read(sources.before);
            const change = next.reduce((sum, value, i) => sum + Math.abs(value - previous[i]), 0) / next.length / 255;
            return { change, detail };
        }, { before, after });
    } finally {
        await page.close();
    }
};

const capture = async (project) => {
    const file = new URL(`../public${project.poster}`, import.meta.url);
    const context = await browser.createBrowserContext();
    try {
        const page = await context.newPage();
        await page.setViewport({ width: WIDTH, height: HEIGHT });
        const response = await page.goto(project.liveUrl, { waitUntil: 'load', timeout: 45_000 });
        if (!response?.ok()) throw new Error(`réponse ${response?.status()}`);
        await new Promise((resolve) => setTimeout(resolve, SETTLE));

        // Masque les bandeaux de cookies, sans rien accepter
        await page.evaluate(() => {
            document.querySelectorAll('body *').forEach((element) => {
                const { position } = getComputedStyle(element);
                if ((position === 'fixed' || position === 'sticky') && /cookie|refuser[^]*accepter/i.test(element.textContent) && element.textContent.length < 1500) {
                    element.style.setProperty('display', 'none', 'important');
                }
            });
        });

        const after = await page.screenshot({
            type: 'webp', quality: 84, encoding: 'base64', clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT },
        });
        const before = existsSync(file) ? await readFile(file, 'base64') : null;
        const { change, detail } = await compare(before, after);
        if (detail < MIN_DETAIL) throw new Error('la page paraît vide');

        const percent = `${(change * 100).toFixed(1)} %`;
        if (change < MIN_CHANGE) return `${project.title} : inchangé (${percent})`;
        await writeFile(file, after, 'base64');
        return `${project.title} : mis à jour (${percent})`;
    } catch (error) {
        // En cas de panne d'un site, on garde son ancienne image
        return `${project.title} : image conservée, ${error.message}`;
    } finally {
        await context.close();
    }
};

const projects = projectsData.filter((project) => project.liveUrl && project.poster);
const results = await Promise.all(projects.map(capture));
await browser.close();
console.log(results.join('\n'));
