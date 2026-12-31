#!/usr/bin/env node
// tools/cloud_render.mjs · one film, many machines (GitHub Actions, workflow render-film). For every film drawn with bausatz/, and for a film whose code/ brings its own render.mjs
// with --from, --to, --jobs and --out.
//   node tools/cloud_render.mjs plan  films/NN-title/code            list of parts for the workflow
//   node tools/cloud_render.mjs part  films/NN-title/code 3          renders part 3 into part-003.mp4 (runs on the machine)
//   node tools/cloud_render.mjs fetch films/NN-title/code out.mp4    waits for the newest run of this branch, renders the "home" ranges and lost parts here, joins everything
//                                                                  a call that is cut off goes on where it stopped when it is started again
// films/NN-title/code/render-job.json: {"from": 0, "to": 1110.375, "args": ["--scale", ".5", "--blur"], "home": [[480, 499]], "machines": 20, "patience": 20, "note": "why"}
// For a film drawn with bausatz/ {"args": ["--blur"]} is enough: whole film, "to" and "home" come from audio/timing.json.
// "home" = whole seconds that show an interview clip: clips are never in the repo, so only the machine that has them can render them (CLIP_FRAMES=folder for fetch). [] = none
// "patience" = minutes after which machines that are still busy are given up; their parts are then rendered here
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const [mode, dir, arg] = process.argv.slice(2);
if (!['plan', 'part', 'fetch'].includes(mode) || !dir) { console.error('plan | part | fetch  films/NN-title/code  [part number | out.mp4]'); process.exit(1); }
const code = path.resolve(dir), read = (file) => JSON.parse(fs.readFileSync(path.join(code, file), 'utf8')), job = read('render-job.json');
const own = fs.existsSync(path.join(code, 'render.mjs')), renderer = own ? ['render.mjs'] : ['--expose-gc', fileURLToPath(new URL('../bausatz/render.mjs', import.meta.url))];
const { duration, clips = [] } = own ? {} : read('audio/timing.json');
job.from ??= 0; job.to ??= duration; job.home ??= clips.map(({ start, end }) => [Math.floor(start - 3), Math.ceil(end + 3)]);      // 3 s (NEAR in bausatz/clips.mjs): a transition still shows the clip, see bausatz/clips.mjs
const sh = (cmd, args, o = {}) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...o });

// the film in order: runs for the machines, cut on whole seconds so that they are all about equally long, and the ranges that stay at home between them
const home = []; for (const [a, b] of job.home.map(([a, b]) => [Math.max(a, job.from), Math.min(b, job.to)]).filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0])) {
  if (home.length && a <= home.at(-1)[1]) home.at(-1)[1] = Math.max(b, home.at(-1)[1]); else home.push([a, b]);
}
const open = []; let at = job.from;
for (const [a, b] of home) { if (a > at) open.push([at, a]); at = b; }
if (at < job.to) open.push([at, job.to]);
const piece = open.reduce((n, [a, b]) => n + b - a, 0) / (job.machines ?? 20);
const cloud = open.flatMap(([a, b]) => { const n = Math.max(1, Math.round((b - a) / piece)); return Array.from({ length: n }, (_, i) => [i ? a + Math.round((b - a) * i / n) : a, i === n - 1 ? b : a + Math.round((b - a) * (i + 1) / n)]); });
const render = ([a, b], out) => execFileSync('node', [...renderer, '--from', `${a}`, '--to', `${b}`, '--jobs', '4', ...(job.args ?? []), '--out', path.resolve(out)], { cwd: code, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, STRICT: '1' } }); // STRICT: a scene that does not load or draw stops the machine, it never leaves a hole in the film
const name = (i) => `part-${String(i).padStart(3, '0')}.mp4`;

if (mode === 'plan') console.log(`parts=${JSON.stringify(cloud.map((_, i) => i))}`);
else if (mode === 'part') render(cloud[+arg], name(arg));
else {
  const repo = sh('git', ['remote', 'get-url', 'origin']).trim().replace(/\.git$/, '').split(/[/:]/).slice(-2).join('/'), branch = sh('git', ['branch', '--show-current']).trim();
  const last = sh('git', ['log', '-1', '--format=%H', '--', path.join(code, 'render-job.json')]).trim();
  const api = (p) => JSON.parse(sh('gh', ['api', `repos/${repo}/${p}`])), nap = (s) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, s * 1000);
  const tmp = path.join(os.tmpdir(), `cloud-${last.slice(0, 10)}`), file = (i) => path.join(tmp, name(i));
  const make = (r, out) => { if (fs.existsSync(out)) return; const half = out.replace(/\.mp4$/, '-new.mp4'); render(r, half); fs.renameSync(half, out); };
  fs.mkdirSync(tmp, { recursive: true }); home.forEach((r, i) => make(r, path.join(tmp, `home-${i}.mp4`)));
  let run;
  for (;;) {      // the newest run of this branch that already knows the last change of the job
    run = api(`actions/workflows/render-film.yml/runs?branch=${encodeURIComponent(branch)}&per_page=1`).workflow_runs[0];
    const mine = run && sh('git', ['merge-base', last, run.head_sha]).trim() === last;
    if (mine && run.status === 'completed') break;
    if (mine && Date.now() - new Date(run.run_started_at) > (job.patience ?? 20) * 60000) { console.log('some machines take too long, the run is stopped'); sh('gh', ['api', '-X', 'POST', `repos/${repo}/actions/runs/${run.id}/cancel`]); nap(20); }
    nap(10);
  }
  for (const x of api(`actions/runs/${run.id}/artifacts?per_page=100`).artifacts) {
    if (fs.existsSync(file(+x.name.split('-')[1]))) continue;
    const zip = path.join(tmp, `${x.name}.zip`);
    try {
      fs.writeFileSync(zip, execFileSync('gh', ['api', `repos/${repo}/actions/artifacts/${x.id}/zip`], { maxBuffer: 1 << 30, stdio: ['ignore', 'pipe', 'pipe'] })); sh('unzip', ['-o', '-q', zip, '-d', tmp]);
    } catch (error) {      // GitHub keeps the parts on hosts of its own (productionresultssa0 … 19.blob.core.windows.net). Where the network settings do not allow them, nothing comes through and the part is rendered here
      console.log(`${x.name} does not come through from ${/https:\/\/([^/?"]+)/.exec(error.stderr ?? '')?.[1] ?? 'GitHub'}`);
    }
  }
  const lost = cloud.map((_, i) => i).filter((i) => !fs.existsSync(file(i)));
  if (lost.length) console.log(`lost on the way, rendered here: ${lost.join(', ')} (${run.html_url})`);
  for (const i of lost) make(cloud[i], file(i));
  const all = [...cloud.map((r, i) => [r[0], file(i)]), ...home.map((r, i) => [r[0], path.join(tmp, `home-${i}.mp4`)])].sort((p, q) => p[0] - q[0]);
  fs.writeFileSync(path.join(tmp, 'list.txt'), all.map(([, f]) => `file '${f}'`).join('\n'));
  sh('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-c', 'copy', '-movflags', '+faststart', path.resolve(arg ?? 'cloud.mp4')]);
  const frames = +sh('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', path.resolve(arg ?? 'cloud.mp4')]), want = Math.round(job.to * 30) - Math.round(job.from * 30);
  if (frames !== want) throw new Error(`${frames} frames instead of ${want}, the parts are in ${tmp}`);
  fs.rmSync(tmp, { recursive: true });
  console.log(`${arg}: ${frames} frames, ${cloud.length} machines, ${((new Date(run.updated_at) - new Date(run.created_at)) / 60000).toFixed(1)} min from push to last part`);
}
