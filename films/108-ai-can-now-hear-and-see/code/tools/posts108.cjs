// Film 108 · screenshots of the real X posts for the post cards (Jakob: "die posts screenshoten und einbauen in der animation").
//   node tools/posts108.cjs [OEMBED_DIR=/tmp/claude-0/f108/posts/oembed] [OUT_DIR=data/posts]   (env ONLY=F19b,…: only these, merged into posts.json)
// Each post: the official X embed (publish.x.com/oembed → widgets.js, dark theme, cards/media hidden) rendered in headless Chromium,
// trimmed to header + text + date (no Follow link, quoted post, likes, reply bar); a cut post ends with "…" like X's own embed text.
// Writes <id>.png (2× pixels) + posts.json: size, the rect of the @handle, and the rects of the key phrases (marked in the film on the word).
// Verbatim rule: the post text is never rewritten; only F02 drops its first line (script marker: "ohne die erste Zeile").
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OE = process.argv[2] || '/tmp/claude-0/f108/posts/oembed', OUT = process.argv[3] || path.join(__dirname, '..', 'data', 'posts');
fs.mkdirSync(OUT, { recursive: true });
// id → key phrases (marked in the film) · drop = leading text removed (marker says so)
const SPEC = {
  F01: { keys: ['The camera only shows my hand and the top half of the pen.', 'It still got "Hello World" right.'] },
  F06: { keys: ['the keyboard is out of the recording frame', 'Even chooses not to reveal what may be a password'] },
  F04: { keys: ["I've practiced guitar for 22 years", 'annotated by GPT 6.3 Astra'] },
  F07: { keys: ["They don't even have a camera!", 'SONAR.'] },
  W11: { keys: ['can perceive motion and sound directly.'] },
  F02: { keys: ['with just the audio', 'worn outer CV joint', 'created a 3D model'], drop: 'Not even car mechanics are safe from AI' },
  F10: { keys: ['The visual understanding was impressively high.', 'add inset zooms'] },
  F14: { keys: ['I gave it a Zillow link', '6.3 is the only one to nail it.'] },
  F18: { keys: ['pinpoint a lost WW1 ship.', '~2.5 hours of usage'] },
  F19: { keys: ["its first rubik's cube turn took 83 minutes.", 'solved the whole thing'] },
  F19b: { keys: ['$597 in api calls.', 'of the 25 hours, 13 was the model thinking and 7 was motors cooling.'] },   // his second post (marker: "zweite Karte")
  F11: { keys: ['it made this video 30 mins later!'] },
  G01: { keys: ["This is incredibly convincing, so much so that you assume it's correct.", 'not even what happens in the play.'] },
};
(async () => {
  const b = await chromium.launch();
  const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null, PJ = path.join(OUT, 'posts.json');
  const meta = ONLY && fs.existsSync(PJ) ? JSON.parse(fs.readFileSync(PJ, 'utf8')) : {};
  for (const [id, spec] of Object.entries(SPEC)) {
    if (ONLY && !ONLY.includes(id)) continue;
    const f = path.join(OE, id + '.json'); if (!fs.existsSync(f)) { console.log('missing oembed', id); continue; }
    const oe = JSON.parse(fs.readFileSync(f, 'utf8'));
    const p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 640, height: 1400 } });
    const html = oe.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<blockquote class="twitter-tweet"[^>]*>/, '<blockquote class="twitter-tweet" data-theme="dark" data-cards="hidden" data-conversation="none" data-dnt="true" data-width="550">');
    await p.setContent(`<html><body style="background:#0b1338;margin:0;padding:20px">${html}<script async src="https://platform.twitter.com/widgets.js"></script></body></html>`, { waitUntil: 'load' });
    try { await p.waitForSelector('iframe[id^=twitter-widget]', { timeout: 25000 }); } catch { console.log('no iframe', id); await p.close(); continue; }
    let fr = null; for (let i = 0; i < 40 && !fr; i++) { fr = p.frames().find((x) => x.url().includes('platform.twitter.com/embed')); if (!fr) await p.waitForTimeout(250); }
    await fr.waitForSelector('[data-testid=tweetText]', { timeout: 20000 });
    await p.waitForTimeout(2500);
    const info = await fr.evaluate((spec) => {
      const art = document.querySelector('article'); const kids = [...art.children];
      const textDiv = art.querySelector('[data-testid=tweetText]');
      // 1 header: drop "· Follow"
      for (const a of art.querySelectorAll('a')) if (/^Follow$/.test(a.textContent.trim())) { const box = a.parentElement; box.style.display = 'none'; }
      // 2 the text: drop links (t.co / pic) and "Show more", end a cut text with "…"
      let cut = false;
      for (const a of [...textDiv.querySelectorAll('a')]) { const tx = a.textContent.trim(); if (/Show more/.test(tx)) { cut = true; a.remove(); continue; } if (/^(https?:\/\/|pic\.|t\.co)/.test(tx) || /pic\.x\.com|t\.co\//.test(tx)) a.remove(); }
      const walker = document.createTreeWalker(textDiv, NodeFilter.SHOW_TEXT); const nodes = []; let n; while ((n = walker.nextNode())) nodes.push(n);
      if (spec.drop) { const n0 = nodes.find((x) => x.nodeValue.includes(spec.drop)); if (n0) { const i = n0.nodeValue.indexOf(spec.drop); let j = n0.nodeValue.indexOf('\n', i); if (j < 0) j = n0.nodeValue.length; while (n0.nodeValue[j] === '\n') j++; n0.nodeValue = n0.nodeValue.slice(0, i) + n0.nodeValue.slice(j); } }
      if (spec.drop) { // the dropped line's emoji (an <img>) and the blank lines after it
        const first = nodes.find((x) => x.nodeValue.trim()); if (first) { for (const im of [...textDiv.querySelectorAll('img')]) if (im.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING) im.remove();
          for (const x of nodes) { if (x === first) break; x.nodeValue = ''; } first.nodeValue = first.nodeValue.replace(/^\s+/, ''); } }
      // trim trailing whitespace of the last text node, add the ellipsis
      const last = nodes.filter((x) => x.nodeValue.trim()).pop(); if (last) { last.nodeValue = last.nodeValue.replace(/[\s…]+$/, '') + (cut || /…\s*$/.test(last.nodeValue) ? '…' : ''); }
      // 3 everything after the text except the time row: quoted post, likes, replies
      const ti = kids.findIndex((k) => k.contains(textDiv)); const timeRow = kids.find((k) => k.querySelector('time'));
      kids.forEach((k, i) => { if (i > ti && k !== timeRow) k.style.display = 'none'; });
      if (timeRow) for (const a of timeRow.querySelectorAll('a')) if (!a.querySelector('time')) a.style.display = 'none';
      return { cut };
    }, spec);
    await p.waitForTimeout(400);
    const root = await fr.evaluateHandle(() => { let e = document.querySelector('article'); while (e.parentElement && e.parentElement !== document.body && e.parentElement.getBoundingClientRect().height - e.getBoundingClientRect().height < 4) e = e.parentElement; return e; });
    const rects = await fr.evaluate(({ keys }) => {
      const art = document.querySelector('article'); let e = art; while (e.parentElement && e.parentElement !== document.body && e.parentElement.getBoundingClientRect().height - e.getBoundingClientRect().height < 4) e = e.parentElement;
      const R0 = e.getBoundingClientRect(); const rel = (r) => [r.x - R0.x, r.y - R0.y, r.width, r.height].map((v) => Math.round(v * 10) / 10);
      const textDiv = art.querySelector('[data-testid=tweetText]');
      const walker = document.createTreeWalker(textDiv, NodeFilter.SHOW_TEXT); const nodes = []; let n; while ((n = walker.nextNode())) nodes.push(n);
      const full = nodes.map((x) => x.nodeValue).join('');
      const at = (k) => { let acc = 0; for (const x of nodes) { if (k <= acc + x.nodeValue.length) return [x, k - acc]; acc += x.nodeValue.length; } const l = nodes[nodes.length - 1]; return [l, l.nodeValue.length]; };
      const out = {};
      for (const key of keys) { const i = full.indexOf(key); if (i < 0) { out[key] = null; continue; } const rg = document.createRange(); const [a, ai] = at(i), [b2, bi] = at(i + key.length); rg.setStart(a, ai); rg.setEnd(b2, bi);
        out[key] = [...rg.getClientRects()].filter((r) => r.width > 2).map(rel); }
      let handle = null; for (const s of art.querySelectorAll('span')) if (/^@\w+$/.test(s.textContent.trim()) && !handle) handle = rel(s.getBoundingClientRect());
      let name = null; const nm = art.querySelector('a[role=link] span span'); if (nm) name = rel(nm.getBoundingClientRect());
      const t = art.querySelector('time'); const time = t ? { text: t.textContent, rect: rel(t.getBoundingClientRect()) } : null;
      return { size: [R0.width, R0.height], keys: out, handle, name, time, text: full };
    }, spec);
    await root.screenshot({ path: path.join(OUT, id + '.png'), omitBackground: false });
    meta[id] = { url: oe.url, author: oe.author_name, scale: 2, ...rects, cut: info.cut };
    console.log(id, rects.size, Object.entries(rects.keys).map(([k, v]) => `${k.slice(0, 24)}:${v ? v.length : 'MISSING'}`).join(' | '));
    await p.close();
  }
  fs.writeFileSync(PJ, JSON.stringify(meta, null, 1));
  await b.close();
})();
