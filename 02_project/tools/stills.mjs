// Usage: node tools/stills.mjs <comp> <frame1,frame2,...> [outdir]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [comp='Main', frames='0', outdir='out/stills'] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: comp});
for (const fr of frames.split(',').map(Number)) {
  const output = path.resolve(outdir, `${comp}_${String(fr).padStart(5,'0')}.png`);
  await renderStill({serveUrl, composition, frame: fr, output, scale: Number(process.env.SCALE || 0.5)});
  console.log('ok', output);
}
