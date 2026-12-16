// Copia los archivos de la web a www/, que es lo que Capacitor mete dentro de la app.
// La web (GitHub Pages) sigue usando los archivos de la raíz sin cambios.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const FILES = ['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of FILES) cpSync(f, `www/${f}`);
console.log(`www/ listo (${FILES.length} archivos)`);
