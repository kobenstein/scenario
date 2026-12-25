#!/usr/bin/env node
// tools/cloud_render.mjs · one film, many machines (GitHub Actions, workflow render-film). For every film whose code/ has a render.mjs with --from, --to, --jobs and --out.
//   node tools/cloud_render.mjs plan  films/NN-title/code            list of parts for the workflow
//   node tools/cloud_render.mjs part  films/NN-title/code 3          renders part 3 into part-003.mp4 (runs on the machine)
//   node tools/cloud_render.mjs fetch films/NN-title/code out.mp4    waits for the newest run of this branch, renders the "home" ranges and lost parts here, joins everything
// films/NN-title/code/render-job.json: {"from": 0, "to": 1110.375, "args": ["--scale", ".5", "--blur"], "home": [[480, 499]], "machines": 20, "note": "why"}
// "home" = whole seconds that show an interview clip: clips are never in the repo, so only the machine that has them can render them.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const [mode, dir, arg] = process.argv.slice(2);
if (!['plan', 'part', 'fetch'].includes(mode) || !dir) { console.error('plan | part | fetch  films/NN-title/code  [part number | out.mp4]'); process.exit(1); }
const code = path.resolve(dir), job = JSON.parse(fs.readFileSync(path.join(code, 'render-job.json'), 'utf8'));
const sh = (cmd, args, o = {}) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...o });

// the film in order: runs for the machines, cut on whole seconds so that they are all about equally long, and the ranges that stay at home between them
const home = [...(job.home ?? [])].map(([a, b]) => [Math.max(a, job.from), Math.min(b, job.to)]).filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0]);
const open = []; let at = job.from;
for (const [a, b] of home) { if (a > at) open.push([at, a]); at = b; }
if (at < job.to) open.push([at, job.to]);
const piece = open.reduce((n, [a, b]) => n + b - a, 0) / (job.machines ?? 20);
const cloud = open.flatMap(([a, b]) => { const n = Math.max(1, Math.round((b - a) / piece)); return Array.from({ length: n }, (_, i) => [i ? a + Math.round((b - a) * i / n) : a, i === n - 1 ? b : a + Math.round((b - a) * (i + 1) / n)]); });
const render = ([a, b], out) => execFileSync('node', ['render.mjs', '--from', `${a}`, '--to', `${b}`, '--jobs', '4', ...(job.args ?? []), '--out', path.resolve(out)], { cwd: code, stdio: ['ignore', 'inherit', 'inherit'] });
const name = (i) => `part-${String(i).padStart(3, '0')}.mp4`;

if (mode === 'plan') console.log(`parts=${JSON.stringify(cloud.map((_, i) => i))}`);
else if (mode === 'part') render(cloud[+arg], name(arg));
else {
  const repo = sh('git', ['remote', 'get-url', 'origin']).trim().replace(/\.git$/, '').split(/[/:]/).slice(-2).join('/'), branch = sh('git', ['branch', '--show-current']).trim();
  const last = sh('git', ['log', '-1', '--format=%H', '--', path.join(code, 'render-job.json')]).trim();
  const api = (p) => JSON.parse(sh('gh', ['api', `repos/${repo}/${p}`])), nap = (s) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, s * 1000);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cloud-')), file = (i) => path.join(tmp, name(i));
  home.forEach((r, i) => render(r, path.join(tmp, `home-${i}.mp4`)));
  let run;
  for (;;) {      // the newest run of this branch that already knows the last change of the job
    run = api(`actions/workflows/render-film.yml/runs?branch=${encodeURIComponent(branch)}&per_page=1`).workflow_runs[0];
    if (run?.status === 'completed' && sh('git', ['merge-base', last, run.head_sha]).trim() === last) break;
    nap(10);
  }
  for (const x of api(`actions/runs/${run.id}/artifacts?per_page=100`).artifacts) {
    const zip = path.join(tmp, `${x.name}.zip`);
    fs.writeFileSync(zip, execFileSync('gh', ['api', `repos/${repo}/actions/artifacts/${x.id}/zip`], { maxBuffer: 1 << 30 })); sh('unzip', ['-o', '-q', zip, '-d', tmp]);
  }
  const lost = cloud.map((_, i) => i).filter((i) => !fs.existsSync(file(i)));
  if (lost.length) console.log(`lost on the way, rendered here: ${lost.join(', ')} (${run.html_url})`);
  for (const i of lost) render(cloud[i], file(i));
  const all = [...cloud.map((r, i) => [r[0], file(i)]), ...home.map((r, i) => [r[0], path.join(tmp, `home-${i}.mp4`)])].sort((p, q) => p[0] - q[0]);
  fs.writeFileSync(path.join(tmp, 'list.txt'), all.map(([, f]) => `file '${f}'`).join('\n'));
  sh('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-c', 'copy', '-movflags', '+faststart', path.resolve(arg ?? 'cloud.mp4')]);
  const frames = +sh('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', path.resolve(arg ?? 'cloud.mp4')]), want = Math.round(job.to * 30) - Math.round(job.from * 30);
  fs.rmSync(tmp, { recursive: true });
  if (frames !== want) throw new Error(`${frames} frames instead of ${want}`);
  console.log(`${arg}: ${frames} frames, ${cloud.length} machines, ${((new Date(run.updated_at) - new Date(run.created_at)) / 60000).toFixed(1)} min from push to last part`);
}
