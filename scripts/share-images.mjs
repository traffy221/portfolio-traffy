// Fabrique les images de partage à partir de la vraie scène 3D : npm run build && npm run partage
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { caseStudies } from '../src/lib/case-studies.ts';

const chromePath = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((path) => path && existsSync(path));
if (!chromePath) throw new Error('Chrome est introuvable : indiquez son chemin dans CHROME_PATH.');

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const root = new URL('../out/', import.meta.url);
const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    try {
        const file = new URL(`.${pathname === '/' ? '/index.html' : pathname}`, root);
        const body = await readFile(file);
        response.writeHead(200, { 'content-type': types[extname(file.pathname)] ?? 'application/octet-stream' }).end(body);
    } catch {
        response.writeHead(404).end();
    }
}).listen(0);
const output = new URL('../public/images/share/', import.meta.url);
await mkdir(output, { recursive: true });

const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.goto(`http://localhost:${server.address().port}/`, { waitUntil: 'load' });
// Sur une vignette, seuls le nom, le métier et le décor comptent
await page.addStyleTag({ content: `
    header, #top a, #top button, .stop-text > :nth-child(n+3) { display: none !important; }
    h1 { top: 34px !important; font-size: 122px !important; }
    #top p { font-size: 30px !important; max-width: 14em !important; }
    .stop-text { width: 36vw !important; }
    .stop-text h2 { font-size: 66px !important; }
    .stop-text p { font-size: 28px !important; }
` });
await page.evaluate(() => {
    document.querySelector('#top p').textContent = 'Développeur full-stack freelance au Sénégal';
});

for (const [id, name] of [['top', 'accueil'], ...caseStudies.map(({ slug }) => [slug, slug])]) {
    await page.evaluate((target) => {
        window.scrollTo({ top: document.getElementById(target).getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
    }, id);
    await new Promise((resolve) => setTimeout(resolve, 3500));
    await page.screenshot({ path: fileURLToPath(new URL(`${name}.jpg`, output)), type: 'jpeg', quality: 84 });
}
await browser.close();
server.close();
console.log('Images de partage prêtes');
