// Builds the web bundle that Capacitor ships inside the app (www/).
import { build } from 'esbuild';
import { mkdirSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

mkdirSync('www/fonts', { recursive: true });

// 1. Native bridge -> www/native.js
await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, target: ['es2019'], outfile: 'www/native.js', logLevel: 'info' });

// 2. Fonts (bundled so the game works offline)
const fontDir = 'node_modules/@fontsource/baloo-2/files';
for (const w of [500, 700, 800]) copyFileSync(join(fontDir, `baloo-2-latin-${w}-normal.woff2`), `www/fonts/baloo-2-${w}.woff2`);

// 3. Game page + privacy policy
copyFileSync('src/index.html', 'www/index.html');
if (existsSync('src/privacy.html')) copyFileSync('src/privacy.html', 'www/privacy.html');

console.log('Built www/:', readdirSync('www').join(', '));
