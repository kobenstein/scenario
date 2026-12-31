// cd bausatz && npm test
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from '../beispiel/film.mjs';
import { closeInto, createFilm, timing } from '../index.mjs';
import { blocks, checkTransitions, checkType, difference, tempo } from '../pruefen.mjs';

const kit = fileURLToPath(new URL('..', import.meta.url));
const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'bausatz-test-'));
after(() => fs.rmSync(folder, { recursive: true }));

/** A small film in its own folder: scenes = source of scenes/teil.mjs */
function filmFolder(name, scenes, words = [['one', 0.2, 0.5], ['two', 0.6, 0.9], ['one', 2.2, 2.5], ['more', 2.6, 2.9]]) {
  const dir = path.join(folder, name);
  for (const sub of ['data', 'audio', 'scenes']) fs.mkdirSync(path.join(dir, sub), { recursive: true });
  fs.writeFileSync(path.join(dir, 'data/rows.json'), JSON.stringify([{ id: 'A.1', start: 0.1, dur: 1.8 }, { id: 'A.2', start: 2, dur: 1.9 }]));
  fs.writeFileSync(path.join(dir, 'audio/timing.json'), JSON.stringify({ duration: 4, words: words.map(([w, s, e]) => ({ w, s, e })), clips: [], midrolls: [{ studio_time: 2 }] }));
  fs.writeFileSync(path.join(dir, 'scenes/teil.mjs'), `import { form, P } from ${JSON.stringify(pathToFileURL(path.join(kit, 'index.mjs')).href)};\nconst wall = (c, colour) => form(c, [[0, 0], [1920, 0], [1920, 1080], [0, 1080]], colour);\n${scenes}`);
  return { dir: pathToFileURL(`${dir}/film.mjs`).href, chunks: ['teil'] };
}

test('a frame looks the same no matter which frames were drawn before it', () => {
  const draw = (times) => {
    const code = `import { build } from ${JSON.stringify(pathToFileURL(path.join(kit, 'beispiel/film.mjs')).href)}; import { createHash } from 'node:crypto';
      const film = await build(); const seen = {};
      for (const t of ${JSON.stringify(times)}) seen[t] = createHash('md5').update(film.frame(t).data()).digest('hex');
      console.log(JSON.stringify(seen));`;
    return JSON.parse(spawnSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' }).stdout);
  };
  const times = [0.5, 3.1, 3.5, 6.2, 7.7, 9.5];
  assert.deepEqual(draw([...times].reverse()), draw(times));
});

test('the example film passes its own checks', async () => {
  const film = await build();
  assert.deepEqual(await checkTransitions(film), []);
  assert.deepEqual(await checkType(film, 0, 12), []);
  assert.equal(film.problems.size, 0);
});

test('a transition that does not end on the new picture, and one that runs empty, are found', async () => {
  const film = await createFilm(filmFolder('kante', `export default () => [
    { id: 'A.1', draw: (c) => { wall(c, P.navy); wall(c, null); form(c, [[300, 300], [900, 300], [900, 700], [300, 700]], P.g2); },
      out: { k: 'fn', lead: .5, dur: 1, fn(c, u, before, after) { if (u < .3) before(c); else if (u < .7) wall(c, P.ink); else { after(c); form(c, [[100, 100], [400, 100], [400, 400], [100, 400]], P.g2); } } } },
    { id: 'A.2', draw: (c) => { wall(c, P.navy); form(c, [[900, 200], [1500, 200], [1500, 900], [900, 900]], P.cream); } },
  ];`));
  const found = await checkTransitions(film);
  assert.equal(found.length, 2, found.join('\n'));
  assert.match(found[0], /KANTE.*A\.1 → A\.2, Ende: \d+ Felder/);
  assert.match(found[1], /LEER.*A\.1 → A\.2/);
});

test('something fast is no jump at the end of a transition, something that vanishes beside it is one', async () => {
  const scenes = (more) => `export default () => {
    const bar = (c, t) => { wall(c, P.navy); form(c, [[1300, 300], [1500, 300], [1500, 700], [1300, 700]], P.sky); const x = 800 + 4000 * (t - 2.5); form(c, [[x, 200], [x + 300, 200], [x + 300, 800], [x, 800]], P.cream); };
    return [{ id: 'A.1', draw: bar, out: { k: 'fn', lead: .5, dur: 1, fn(c, u, before, after, t) { bar(c, t); ${more} } } }, { id: 'A.2', draw: bar }];
  };`;
  assert.deepEqual(await checkTransitions(await createFilm(filmFolder('schnell', scenes('')))), []);
  const found = await checkTransitions(await createFilm(filmFolder('weg', scenes('if (u > .5) form(c, [[100, 100], [400, 100], [400, 400], [100, 400]], P.g2);'))));
  assert.equal(found.length, 1, found.join('\n'));
  assert.match(found[0], /KANTE.*A\.1 → A\.2, Ende/);
});

test('the tempo counts how long a picture stands without a transition', async () => {
  const film = await build();
  const [first, second, third] = tempo(film);
  const [into, out] = film.shots.map(film.transition);
  assert.equal(first.free, into.start - first.start);
  assert.ok(Math.abs(second.free - (out.start - into.start - into.dur)) < 1e-9);
  assert.ok(second.free < second.stands);
  assert.ok(Math.abs(third.start + third.stands - film.duration) < 1e-9);
  assert.deepEqual(tempo(film, second.start, third.start).map(({ id }) => id), [second.id]);
});

test('type in the subtitles, at the edge or too small is found', async () => {
  const film = await createFilm(filmFolder('schrift', `import { type } from ${JSON.stringify(pathToFileURL(path.join(kit, 'index.mjs')).href)};
  export default () => [{ id: 'A.1', draw(c) { wall(c, P.navy); type(c, 'FINE', 300, 400, { size: 80 }); type(c, 'TOO LOW', 300, 930, { size: 80 }); type(c, 'CUT OFF AT THE EDGE', 1500, 300, { size: 90 }); type(c, 'tiny label', 300, 600, { size: 14, font: 'sans' }); } }];`));
  const found = (await checkType(film)).join('\n');
  assert.match(found, /„TOO LOW“ liegt in den Untertiteln/);
  assert.match(found, /„CUT OFF AT THE EDGE“ ist am Bildrand abgeschnitten/);
  assert.match(found, /„tiny label“ ist mit 14 px zu klein/);
  assert.doesNotMatch(found, /FINE/);
});

test('a phrase that nobody says is reported, and there is no final render', async () => {
  const given = filmFolder('wort', `export default () => [{ id: 'A.1', draw(c, t, s) { wall(c, t > s.w('three') ? P.navy : P.ink); } }, { id: 'A.2', draw(c, t, s) { wall(c, t > s.w('one') ? P.navy : P.ink); } }];`);
  const film = await createFilm(given);
  film.frame(1);
  film.frame(2.4);
  assert.deepEqual([...film.problems], ['A.1: nobody says "three"']);
  fs.writeFileSync(new URL(given.dir), `import { createFilm } from ${JSON.stringify(pathToFileURL(path.join(kit, 'index.mjs')).href)};\nexport const build = () => createFilm({ dir: import.meta.url, chunks: ['teil', 'fehlt'] });`);
  const run = spawnSync(process.execPath, [path.join(kit, 'render.mjs'), '--film', fileURLToPath(given.dir), '--out', path.join(folder, 'x.mp4'), '--to', '0.2'], { encoding: 'utf8' });
  assert.equal(run.status, 3, run.stderr);
  assert.match(run.stderr, /scenes\/fehlt\.mjs is missing/);
});

test('a preview in parts is finished although a scene file is missing, and says so once', () => {
  const given = filmFolder('teile', `export default () => [{ id: 'A.1', draw(c) { wall(c, P.navy); } }, { id: 'A.2', draw(c) { wall(c, P.ink); } }];`);
  fs.writeFileSync(new URL(given.dir), `import { createFilm } from ${JSON.stringify(pathToFileURL(path.join(kit, 'index.mjs')).href)};\nexport const build = () => createFilm({ dir: import.meta.url, chunks: ['teil', 'spaeter'] });`);
  const video = path.join(folder, 'teile.mp4');
  const run = spawnSync(process.execPath, [path.join(kit, 'render.mjs'), '--film', fileURLToPath(given.dir), '--out', video, '--to', '1', '--scale', '.1', '--jobs', '2'], { encoding: 'utf8' });
  assert.equal(run.status, 3, run.stderr);
  assert.equal(run.stderr.match(/scenes\/spaeter\.mjs is missing/g).length, 1);
  const probe = spawnSync('ffprobe', ['-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', video], { encoding: 'utf8' });
  assert.equal(Number(probe.stdout), 30);
});

// nothing between the scene and the pixels: no camera breath, no vignette, no grain
const bare = { float: () => ({ x: 0, y: 0, z: 1, r: 0 }), finish: () => {} };
const colours = (picture) => new Set(new Uint32Array(Uint8Array.from(picture.data()).buffer)).size;

test('a transition leaves no hairline where its outline cuts through the layers of a picture', async () => {
  const film = await createFilm({ ...bare, ...filmFolder('haarlinie', `const both = (c) => { wall(c, P.cream); wall(c, P.navy); };
  export default () => [
    { id: 'A.1', draw: both, out: { k: 'fn', lead: .5, dur: 1, fn(c, u, before, after) { before(c); c.beginPath(); c.arc(960, 540, 300.5, 0, 7); c.clip(); after(c); } } },
    { id: 'A.2', draw: both },
  ];`) });
  const [still, turning] = [0.5, 2].map((t) => Uint8Array.from(film.frame(t).data()));
  assert.ok(turning.every((value, i) => Math.abs(value - still[i]) <= 2)); // 2 = rounding
});

test('blur mixes only what is quick, and never reaches across a hard cut', async () => {
  const film = await createFilm({ ...bare, ...filmFolder('unschaerfe', `export default () => [
    { id: 'A.1', draw: (c, t) => { wall(c, P.navy); c.fillStyle = P.g2; c.fillRect(t * 1000, 300, 200, 200); }, fast: () => [[1, 1.5]] },
    { id: 'A.2', draw: (c) => wall(c, P.cream), fast: (s) => [[s.a, s.b]] },
  ];`) });
  assert.equal(colours(film.frame(0.5, { blur: true })), 2, 'slow part');
  assert.equal(colours(film.frame(1.2)), 2, 'without blur');
  assert.ok(colours(film.frame(1.2, { blur: true })) > 6, 'quick part');
  assert.equal(colours(film.frame(2, { blur: true })), 1, 'first frame after the cut');
});

test('a character that our fonts do not have is an error, not an empty box', async () => {
  const film = await createFilm(filmFolder('zeichen', `import { type } from ${JSON.stringify(pathToFileURL(path.join(kit, 'index.mjs')).href)};
  export default () => [{ id: 'A.1', draw(c, t) { type(c, t < 1 ? '“Größe” – 5 € × 2' : 'A → B', 300, 400, { font: t < .5 ? 'serif' : 'sans' }); } }];`));
  film.frame(0.2);
  film.frame(0.8);
  assert.throws(() => film.frame(1.5), /"sans" has no character "→" \(in "A → B"\)/);
});

test('clips without frames stop the final render only where they are seen', async () => {
  const given = filmFolder('clip', `export default () => [{ id: 'A.1', draw(c) { wall(c, P.navy); } }];`);
  const timingFile = new URL('audio/timing.json', given.dir);
  fs.writeFileSync(timingFile, JSON.stringify({ ...JSON.parse(fs.readFileSync(timingFile, 'utf8')), clips: [{ id: 'C1', start: 3.5, end: 3.9 }] })); // more than 3 s (NEAR in clips.mjs) after the first range, less after the second
  fs.writeFileSync(new URL('audio/clips_cfg.json', given.dir), JSON.stringify({ C1: { speaker: 'A B', role: 'c', year: 2026, src: 'd' } }));
  fs.writeFileSync(new URL(given.dir), `import { createFilm } from ${JSON.stringify(pathToFileURL(path.join(kit, 'index.mjs')).href)};\nexport const build = () => createFilm({ dir: import.meta.url, chunks: ['teil'], clips: { C1: { row: 'A.2' } } });`);
  const run = (...range) => spawnSync(process.execPath, [path.join(kit, 'render.mjs'), '--film', fileURLToPath(given.dir), '--out', path.join(folder, 'clip.mp4'), ...range], { encoding: 'utf8' });
  const before = run('--to', '0.2');
  assert.equal(before.status, 0, before.stderr);
  const touching = run('--to', '1');
  assert.equal(touching.status, 3);
  assert.match(touching.stderr, /no frames of clip C1/);
});

test('a clip closes into the rectangle of the next shot, or in the way that this shot brings along', () => {
  assert.equal(closeInto({ screen: [0, 0, 100] }).k, 'fn');
  const own = { k: 'fn', dur: 1, fn() {} };
  assert.equal(closeInto({ fromClip: own }), own);
});

test('phrases: case and punctuation do not matter, nth and after choose, ad breaks have a time', () => {
  const file = path.join(folder, 'timing.json');
  const words = ['He', 'said:', '“One', 'light.”', 'One', 'lighter', 'day'].map((w, i) => ({ w, s: i, e: i + 0.5 }));
  fs.writeFileSync(file, JSON.stringify({ duration: 9, words, midrolls: [{ studio_time: 4.2 }], clips: [{ id: 'C1', start: 1, end: 2 }] }));
  const T = timing(file);
  assert.equal(T.G('one light'), 2);
  assert.equal(T.GE('one light'), 3.5);
  assert.equal(T.G('one light', 1), 4);
  assert.equal(T.G('one', 0, 3), 4);
  assert.equal(T.gHas('one dark'), false);
  assert.throws(() => T.G('one dark'), /nobody says "one dark"/);
  assert.equal(T.MR(1), 4.2);
  assert.throws(() => T.MR(2), /ad break 2/);
  assert.throws(() => T.clip('C9'), /there are: C1/);
  assert.deepEqual(T.GW('said', 'light').map(({ w }) => w), ['said:', '“One', 'light.”']);
});

test('film grain is no difference, a moved shape is one', async () => {
  const film = await build();
  const one = blocks(film.frame(1));
  assert.equal(difference(one, blocks(film.frame(1.0001))).count, 0);
  assert.ok(difference(one, blocks(film.frame(6))).count > 100);
});

test('the renderer writes BT.709 video in parts and one sheet of stills', () => {
  const out = path.join(folder, 'teile.mp4');
  const film = path.join(kit, 'beispiel/film.mjs');
  const run = (...options) => spawnSync(process.execPath, ['--expose-gc', path.join(kit, 'render.mjs'), '--film', film, ...options], { encoding: 'utf8' });
  const video = run('--out', out, '--from', '1', '--to', '2', '--scale', '.2', '--jobs', '2');
  assert.equal(video.status, 0, video.stderr);
  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height,color_range,color_space,nb_frames', '-of', 'default=nw=1:nk=1', out], { encoding: 'utf8' }).stdout.trim().split('\n');
  assert.deepEqual(probe, ['384', '216', 'tv', 'bt709', '30']);
  const sheet = path.join(folder, 'bogen.jpg');
  assert.equal(run('--snap', '1,E.2', '--dir', path.join(folder, 'snaps'), '--sheet', sheet, '--scale', '.2').status, 0);
  assert.ok(fs.statSync(sheet).size > 10000);
  assert.equal(fs.readdirSync(path.join(folder, 'snaps')).length, 2);
});
