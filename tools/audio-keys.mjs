/*
 * Imprime en JSON todas las claves de audio de la app con su texto,
 * leyendo directamente los archivos de datos (misma fuente que la app).
 *   node tools/audio-keys.mjs > claves.json
 */
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: { App: {} } };
createContext(ctx);
for (const f of ['letters', 'syllables', 'words', 'audio-keys']) {
  runInContext(readFileSync(join(root, 'js/data', f + '.js'), 'utf8'), ctx, { filename: f + '.js' });
}
process.stdout.write(JSON.stringify(ctx.window.App.data.audioKeys(), null, 2) + '\n');
