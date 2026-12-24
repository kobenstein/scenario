#!/usr/bin/env node
// engine/cloud.mjs · one film, many machines (GitHub Actions, workflow render-engine).
//   node engine/cloud.mjs plan            list of parts for the workflow (reads engine/render-job.json)
//   node engine/cloud.mjs part 3          renders part 3 of the job into part-003.mp4 (runs on the machine)
//   node engine/cloud.mjs fetch out.mp4   waits for the newest run of this branch, loads all parts and joins them (runs at home)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const job = JSON.parse(fs.readFileSync(path.join(here, 'render-job.json'), 'utf8'));
const fps = job.fps ?? 30;
const first = Math.round(job.from * fps);
const total = Math.round(job.to * fps) - first;
const machines = Math.min(job.machines ?? 20, 20, Math.ceil(total / fps));
// cuts lie on whole seconds of the job, so every part starts with its own key frame
const cut = (i) => (i >= machines ? total : Math.round((total * i) / machines / fps) * fps);
const sh = (cmd, args, o = {}) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...o });
const [mode, arg] = process.argv.slice(2);

if (mode === 'plan') {
  console.log(`parts=${JSON.stringify(Array.from({ length: machines }, (_, i) => i))}`);
} else if (mode === 'part') {
  const i = +arg;
  const a = first + cut(i);
  const b = first + cut(i + 1);
  const out = `part-${String(i).padStart(3, '0')}.mp4`;
  const args = [path.join(here, 'render.mjs'), job.scene, '--from', `${a / fps}`, '--to', `${b / fps}`];
  for (const k of ['scale', 'samples', 'crf', 'preset', 'fps']) if (job[k] !== undefined) args.push(`--${k}`, `${job[k]}`);
  execFileSync('node', [...args, '--out', out], { stdio: 'inherit' });
} else if (mode === 'fetch') {
  const repo = sh('git', ['remote', 'get-url', 'origin']).trim().replace(/\.git$/, '').split(/[/:]/).slice(-2).join('/');
  const head = sh('git', ['log', '-1', '--format=%H', '--', path.join(here, 'render-job.json')]).trim();
  const api = (p) => JSON.parse(sh('gh', ['api', `repos/${repo}/${p}`]));
  const nap = (s) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, s * 1000);
  let run;
  for (;;) {
    run = api('actions/runs?event=push&per_page=20').workflow_runs.find((r) => r.name === 'render-engine' && r.head_sha === head);
    if (run?.status === 'completed') break;
    nap(10);
  }
  if (run.conclusion !== 'success') throw new Error(`run ${run.id}: ${run.conclusion} (${run.html_url})`);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cloud-'));
  const arts = api(`actions/runs/${run.id}/artifacts?per_page=100`).artifacts;
  for (const x of arts) {
    const zip = path.join(dir, `${x.name}.zip`);
    fs.writeFileSync(zip, execFileSync('gh', ['api', `repos/${repo}/actions/artifacts/${x.id}/zip`], { maxBuffer: 1 << 30 }));
    sh('unzip', ['-o', '-q', zip, '-d', dir]);
  }
  const parts = fs.readdirSync(dir).filter((f) => /^part-\d+\.mp4$/.test(f)).sort();
  if (parts.length !== machines) throw new Error(`${parts.length} of ${machines} parts`);
  fs.writeFileSync(path.join(dir, 'list.txt'), parts.map((f) => `file '${f}'`).join('\n'));
  sh('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-i', path.join(dir, 'list.txt'), '-c', 'copy', '-movflags', '+faststart', arg ?? 'cloud.mp4']);
  fs.rmSync(dir, { recursive: true });
  const secs = (new Date(run.updated_at) - new Date(run.created_at)) / 1000;
  console.log(`${arg}: ${total} frames from ${machines} machines, ${secs.toFixed(0)} s from push to last part`);
} else {
  console.error('plan | part <n> | fetch <out.mp4>');
  process.exit(1);
}
