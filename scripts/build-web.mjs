// Copia los archivos de la web a www/, que es lo que Capacitor mete dentro de la app.
// La web (GitHub Pages) sigue usando los archivos de la raíz sin cambios.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const FILES = ['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of FILES) cpSync(f, `www/${f}`);

// La app necesita el runtime de Capacitor (registerPlugin) antes del script principal.
// Solo se agrega a la copia de www/: la web no lo carga.
cpSync('node_modules/@capacitor/core/dist/capacitor.js', 'www/capacitor.js');
const html = readFileSync('www/index.html', 'utf8');
const TAG = '<script src="capacitor.js"></script>\n';
if (!html.includes('<script>')) throw new Error('index.html: no se encontró <script>');
writeFileSync('www/index.html', html.replace('<script>', TAG + '<script>'));
console.log(`www/ listo (${FILES.length} archivos + capacitor.js)`);
