#!/usr/bin/env python3
"""Modell-Sperre: keine Vertonung und kein Endrender ohne Nachweis, dass Text und Animationscode mit dem geforderten Modell und der geforderten Denkstufe entstanden sind.

Gefordert ist, was in regeln/modell.json steht. Wechselt das Modell, wird nur diese Datei geändert.

    python3 tools/modell_sperre.py --film films/NN-titel --schritt stimme --text skript/vo-vN.txt     vor der Vertonung
    python3 tools/modell_sperre.py --film films/NN-titel --schritt render --einstieg code/film.mjs    nach jeder Station und vor dem Endrender

Quelle ist das echte Sitzungsprotokoll: die Seiten, die das System beim Werkzeug list_events selbst auf die Platte legt. verbrauch.md und Briefe zählen nicht. Das Skript
sagt, welche Seiten noch fehlen. Geprüft wird:
  1. Die Hauptsitzung steht auf dem geforderten Modell und der geforderten Denkstufe.
  2. Der Animationscode, der im Bild landet, und der Sprechtext tauchen im Protokoll Stück für Stück zuerst als von einem sauberen Teil geschrieben auf. Darum besteht
     altes Material nach dem Umstellen nicht von selbst, und kopierte Bausätze alter Filme fallen auf.
  3. Jede Kritik und jede Prüfung im Zeitraum lief sauber. Sonst muss derselbe Auftrag (gleiche description) sauber neu laufen.
  4. Das Protokoll ist lückenlos: von jetzt zurück bis zum letzten Nachweis, beim ersten Mal bis zur Umstellung auf das geforderte Modell oder bis zum Anfang der Sitzung.
Ende: 0 = frei · 2 = gesperrt, falsche Teile gefunden · 3 = gesperrt, Protokollseiten fehlen noch. Bestandenes steht in films/NN-titel/modell-nachweis.json. Mit dieser
Datei gilt unveränderter Code sofort als frei, auch auf GitHub-Rechnern. Sie gehört mit ins Repo. Der gemeinsame Zeichen-Bausatz hat seinen eigenen Nachweis in
bausatz/modell-nachweis.json, der für alle Filme gilt. Nach Änderungen am Bausatz: --film bausatz --schritt render --einstieg index.mjs

Was das Protokoll nicht von selbst hergibt: Die Denkstufe eines Agenten steht nur als Parameter im Aufruf. Fehlt er, erbt der Agent die Stufe der Hauptsitzung (gemessen
am 24.12.2026), dann zählt deren Nachweis. Bei der Hauptsitzung stehen nur Änderungen im Protokoll. Den Startwert belegt ein Aufruf von get_session, darum gehört er an den
Anfang jedes Film-Threads. Übliche Formeln findet das Skript nicht eindeutig wieder, darum dürfen je Datei bis zu 15 % ohne Nachweis sein. Auch kleine Änderungen per sed oder
Skript stehen nirgends am Stück. Reicht das Protokoll bis zur Umstellung zurück, erkennt das Skript sie als Nähte, siehe naehte(). Das Siegel im Nachweis fängt Versehen ab, es ist
keine Verschlüsselung.

Teile von einer Denkstufe unter auch_denkstufen bleiben überall gültig, auch im Bausatz (seit 28.12.2026: gefordert ist high, max zählt weiter).
Darf ein einzelner Film auch mit einer anderen Denkstufe entstehen, steht das mit Freigabe in regeln/modell.json unter film_ausnahmen. Es gilt nur für dessen eigene Dateien, nie für
den Bausatz, und sein Nachweis macht nichts für andere Filme frei. Wird der Eintrag gelöscht, gilt für den Film wieder nur, was für alle gilt.

Ausnahme nur, wenn Jakob für genau diesen Film schreibt, dass Vorhandenes bleiben darf: --ausnahme <id seiner Nachricht>. Sie steht danach sichtbar im Nachweis."""
import argparse, base64, hashlib, itertools, json, os, re, subprocess, sys, time, zlib
from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
CFG = json.loads((ROOT / 'regeln/modell.json').read_text(encoding='utf-8'))
SOLL, STUFE = CFG['modell'], CFG['denkstufe']
STUFEN = [STUFE, *CFG.get('auch_denkstufen', [])]                                                          # die geforderte zuerst, dahinter die, deren Teile gültig bleiben
NACHWEIS = 'modell-nachweis.json'
CODE = {'.mjs', '.js', '.cjs', '.ts', '.jsx', '.tsx', '.html', '.css', '.glsl', '.frag', '.vert', '.wgsl', '.cc', '.cpp', '.c', '.h', '.hpp', '.rs', '.py'}
NICHT_BILD = {'node_modules', 'vendor', '.git', 'audio', 'tools', 'data', 'docs', 'test', 'tests'}      # fremde Bibliotheken, Ton, Messwerkzeuge, reine Daten
SEITEN = '/tmp/claude-tool-results/*/*list_events*.txt'                                                   # hier legt das System große Werkzeug-Ergebnisse ab
GEMEINSAM = ROOT / 'bausatz'                                                                              # Code, den alle Filme laden
VOLLE_SEITE = 100                                                                                         # mehr Ereignisse gibt list_events nicht her
LAENGE = 32                                                                                               # Zeichen je Spur, kürzere kommen zufällig doppelt vor
OHNE_NACHWEIS, ALTER_BAUSATZ, MAX_ALTER = .15, .30, 15 * 60                                               # gemessen an #113: sauberer Code höchstens 9 % und 13 %
NAHT = 2 * LAENGE                                                                                         # Lücke um eine kleine Änderung. #111: danach höchstens 6 % offen, alter Code über 87 %
SCHREIBEND = {'Bash', 'Write', 'Edit', 'MultiEdit', 'NotebookEdit'}                                       # damit lassen sich Dateien ändern
PRUEFER = {'render': r'krit|critic|critiq|prüf|pruef|check|review|abnahme|\bqa\b'}
PRUEFER['stimme'] = PRUEFER['render'] + r'|fakt|fact|recherch|research|quelle'
ERBT_STUFE = {None, 'general-purpose', 'claude', 'fork'}                                                  # Agenten ohne eigene Voreinstellung
UNBEKANNT = '~'                                                                                           # sortiert hinter jeder Zeitangabe
OHNE_STUFE = 'Denkstufe der Hauptsitzung steht nicht im Protokoll'


def passt(modell):
    return any(re.match(re.escape(m) + r'(?![0-9])', modell or '') for m in [SOLL, *CFG.get('auch_erlaubt', [])])


def stufen_fuer(film):
    """Denkstufen, die für diesen Film zählen: immer die geforderte und auch_denkstufen, dazu was film_ausnahmen in regeln/modell.json für seine Nummer erlaubt."""
    return list(dict.fromkeys([*STUFEN, *CFG.get('film_ausnahmen', {}).get(film.name.split('-')[0], {}).get('auch_denkstufen', [])]))


def sekunden(iso): return datetime.fromisoformat(iso[:19] + '+00:00').timestamp()


def wien(iso):
    return datetime.fromisoformat(iso[:19] + '+00:00').astimezone(ZoneInfo('Europe/Vienna')).strftime('%d.%m. %H:%M')


# ---------- Text in vergleichbare Spuren zerlegen ----------
_nummer, _leer = re.compile(r'^\s*(?:[\w./-]+:)?\d+[\t→:]', re.M), re.compile(r'[\s\\]+')
_zahl, _nach_zeichen = re.compile(r'#[0-9a-fA-F]{3,8}\b|0x[0-9a-fA-F]+|\d+(?:\.\d+)?|\.\d+'), re.compile(r'(?<=[;{}(,])[^;{}(,)]')
_kein_wort, _wortanfang = re.compile(r'[^a-z0-9]+'), re.compile(r'(?<= )[a-z0-9]')


def stellen(text, art):
    """(Lage, Spur) der Reihe nach: kurze Stücke fester Länge ab jeder Stelle nach einem Satzzeichen (Code) oder ab jedem Wort (Text). Eine kleine Änderung trifft nur die Stücke
    um sie herum. Leerraum, Zeilennummern, Zahlen und Farben spielen keine Rolle, damit Feinabstimmung nicht als neuer Code gilt."""
    text = text.replace('\\n', '\n'); anfang = _nach_zeichen if art == 'code' else _wortanfang
    n = _zahl.sub('#', _leer.sub('', _nummer.sub('', text))) if art == 'code' else ' ' + _kein_wort.sub(' ', text.lower())
    return [(m.start(), n[m.start():m.start() + LAENGE]) for m in anfang.finditer(n, 0, max(0, len(n) - LAENGE + 1))]


def spuren(text, art): return [spur for _, spur in stellen(text, art)]


def kurz(spur): return base64.b85encode(hashlib.sha1(spur.encode()).digest()[:4]).decode()


def packe(menge):
    """Die sortierten Werte als Abstände, nach Bytestellen geordnet und gepackt, das ist halb so lang wie die Werte selbst. Am Doppelpunkt vorne erkennt entpacke() diese Form,
    in base85 kommt er nicht vor."""
    werte = sorted(int.from_bytes(base64.b85decode(x), 'big') for x in menge); abstand = [b - a for a, b in zip([0, *werte], werte)]
    return ':' + base64.b85encode(zlib.compress(b''.join(bytes(a >> stelle & 255 for a in abstand) for stelle in (24, 16, 8, 0)), 9)).decode() if menge else ''


def entpacke(text):
    if not (text or '').startswith(':'): return {text[i:i + 5] for i in range(0, len(text or ''), 5)}      # Nachweise bis 25.12.2026: jeder Wert für sich
    b = zlib.decompress(base64.b85decode(text[1:])); n = len(b) // 4
    return {base64.b85encode(w.to_bytes(4, 'big')).decode() for w in itertools.accumulate(int.from_bytes(b[i::n], 'big') for i in range(n))}


# ---------- Protokoll lesen ----------
class Ereignis:
    def __init__(self, roh, sitzung):
        self.zeit = roh['created_at']; self.art = next(k for k in roh if k != 'created_at')
        c = roh[self.art].get('internal_anthropic_catchall', roh[self.art]); m = c.get('message') if isinstance(c.get('message'), dict) else {}
        self.id = roh[self.art].get('uuid') or c.get('uuid'); self.sitzung = c.get('session_id') or sitzung; self.anker = c.get('user_message_uuids') or []
        self.teil = c.get('parent_tool_use_id')                                    # der Agent, zu dem das Ereignis gehört, sonst None
        self.modell = m.get('model') if self.art == 'assistant' and m.get('model') != '<synthetic>' else None
        self.antwort = m.get('id'); self.geschrieben, self.gelesen, self.rufe, self.ergebnisse = [], [], [], []
        for b in m.get('content') if isinstance(m.get('content'), list) else []:
            if b.get('type') == 'text' and self.art == 'assistant': self.geschrieben.append(b.get('text') or '')
            elif b.get('type') == 'tool_use':
                self.rufe.append((b.get('id'), b.get('name') or '', b.get('input') or {}))
                (self.gelesen if b.get('name') in ('Agent', 'Task') else self.geschrieben).extend(zeichenketten(b.get('input')))      # ein Auftrag ist für den Agenten gelesenes Material
            elif b.get('type') == 'tool_result':                                   # Nachrichten von Menschen und Zusammenfassungen sagen nichts über die Herkunft
                t = b.get('content'); t = [t] if isinstance(t, str) else [x['text'] for x in t or [] if isinstance(x, dict) and x.get('text')]
                tr = c.get('tool_use_result'); self.gelesen += t
                self.ergebnisse.append((b.get('tool_use_id'), tr.get('resolvedModel') if isinstance(tr, dict) else None, '\n'.join(t)))
        q = (c.get('request') or {}) if self.art == 'control_request' else {}
        self.setzt_modell = q.get('model') if q.get('subtype') == 'set_model' else None
        self.setzt_stufe = (q.get('settings') or {}).get('effortLevel') if q.get('subtype') == 'apply_flag_settings' else None


def zeichenketten(x):
    if isinstance(x, str): yield x
    elif isinstance(x, dict):
        for k, v in x.items():
            if k != 'old_string': yield from zeichenketten(v)
    elif isinstance(x, list):
        for v in x: yield from zeichenketten(v)


def lade_seiten(muster):
    """Alle lückenlosen Protokollseiten als Listen von Ereignissen. Kleine Seiten legt das System nicht ab, sie stehen dann als Ergebnis in einer späteren Seite.
    Mit kinds geholte Seiten haben Löcher und zählen nicht, außer sie sind voll, denn dann wurde nichts gefiltert. Ob kinds gesetzt war, steht im Aufruf, und dessen Ergebnis nennt
    die abgelegte Datei. Fehlt der Aufruf noch, wie bei der neuesten Seite, zählt sie auch mit Systemereignissen. Arbeitet ein Agent lange allein, gibt es davon keine."""
    offen = [(p.name, p.read_text(encoding='utf-8', errors='replace')) for m in muster for p in sorted(Path('/').glob(str(Path(m).resolve()).lstrip('/')))]
    dateien, geholt, rufe, klein = {name: {name} for name, _ in offen}, {}, {}, {}      # dateien: Name -> Werkzeug-Ergebnisse, die ihn nennen
    while offen := offen or [(id, klein.pop(id)) for id in rufe.keys() & klein.keys()]:
        quelle, text = offen.pop(0); i = text.find('{"ccr"')
        if i < 0 or quelle in geholt: continue
        try: d = json.JSONDecoder().raw_decode(text[i:])[0]['ccr']
        except (ValueError, KeyError): continue
        roh = d.get('data') or []
        if not roh: continue
        namen = [str(c['session_id']) for e in roh for k in e if k != 'created_at' for c in [e[k].get('internal_anthropic_catchall', e[k])] if c.get('session_id')]
        namen = [n for n in namen if not n.startswith('cse_')]; ev = [Ereignis(e, max(set(namen), key=namen.count) if namen else None) for e in roh]
        geholt[quelle] = ev, ev[0].id == d.get('first_id') and ev[-1].id == d.get('last_id')
        for e in ev:
            rufe.update({id: ein for id, name, ein in e.rufe if name.endswith('__list_events')})
            for id, _, t in e.ergebnisse:
                if '{"ccr"' in t[:4000]: klein[id] = t
                for name in dateien.keys() & re.findall(r'[\w.-]+\.txt', t[:1000]): dateien[name].add(id)

    def ganz(quelle, ev, rand):
        ruf = next((rufe[id] for id in dateien.get(quelle, {quelle}) if id in rufe), None)
        if ruf is None: return quelle in dateien and rand and (len(ev) == VOLLE_SEITE or any(e.art == 'system' for e in ev))
        return not ruf.get('kinds') or len(ev) == ruf.get('limit', 20)
    return [ev for quelle, (ev, rand) in geholt.items() if ganz(quelle, ev, rand)]


def ketten_aus(seiten):
    """Seiten, die sich um mindestens ein Ereignis überlappen, ergeben eine lückenlose Kette."""
    gruppen = []
    for ev in seiten:
        neu = {e.id: e for e in ev}
        for g in [g for g in gruppen if g.keys() & neu.keys()]: neu.update(g); gruppen.remove(g)
        gruppen.append(neu)
    return sorted((sorted(g.values(), key=lambda e: e.zeit) for g in gruppen), key=lambda k: k[-1].zeit)


# ---------- Wer hat was mit welchem Modell geschrieben? ----------
class Agent:
    def __init__(self): self.start, self.name, self.typ, self.stufe, self.gelaufen, self.fertig = None, '?', None, None, set(), False


def auftrag(name):
    """Description ohne Zusätze wie „Runde 2“ oder „neu“, damit eine Wiederholung als derselbe Auftrag zählt."""
    return re.sub(r'\b(?:neu|nochmal|erneut|runde|durchgang|versuch|v)\s*\d*\b|[^a-z0-9äöüß]+', '', name.lower())


class Sitzung:
    def __init__(self, ketten, stufen=STUFEN):
        self.erlaubt = stufen; self.ketten, self.agenten, self.umstellung, self.beginn = ketten, defaultdict(Agent), None, {}
        self.stufen = []                                                           # (Zeit, Denkstufe der Hauptsitzung, True = umgestellt / False = mit get_session gemessen)
        self.ereignisse = sorted((e for k in ketten for e in k), key=lambda e: e.zeit); modell, messungen = None, set()
        for e in self.ereignisse:
            if e.antwort: self.beginn.setdefault(e.antwort, e.zeit)
            if e.modell and e.teil: self.agenten[e.teil].gelaufen.add(e.modell)
            elif e.modell: modell = e.modell
            for id, name, ein in e.rufe:
                if name in ('Agent', 'Task'): a = self.agenten[id]; a.start, a.name, a.typ, a.stufe = e, str(ein.get('description') or '?'), ein.get('subagent_type'), ein.get('effort')
                elif name.endswith('__get_session') and not ein.get('session_id'): messungen.add(id)
            for id, lief, text in e.ergebnisse:
                if id in self.agenten: self.agenten[id].fertig = True; self.agenten[id].gelaufen |= {lief} - {None}
                if id in messungen and (m := re.search(r'"effort_level":\s*"(\w+)"', text)): self.stufen.append((e.zeit, m[1], False))
            if e.setzt_modell and passt(e.setzt_modell) and modell and not passt(modell): self.umstellung = (e.zeit, modell)
            if e.setzt_stufe: self.stufen.append((e.zeit, e.setzt_stufe, True))

    def stufe_haupt(self, e):
        """Denkstufe der Hauptsitzung bei diesem Ereignis. Eine Änderung gilt erst ab der nächsten Antwort des Modells."""
        zeit = self.beginn.get(e.antwort, e.zeit); vorher = [s for s in self.stufen if s[0] <= zeit]; danach = [s for s in self.stufen if s[0] > zeit]
        if vorher: return vorher[-1][1]
        return danach[0][1] if danach and not danach[0][2] else None               # ohne Änderung dazwischen galt der später gemessene Wert schon hier

    def stufe_agent(self, a):
        if a.stufe and a.typ != 'fork': return a.stufe
        if a.start and a.typ in ERBT_STUFE: return self.stufe_agent(self.agenten[a.start.teil]) if a.start.teil else self.stufe_haupt(a.start)

    def urteil_agent(self, a, erlaubt=None):
        """('ok' | 'falsch' | 'offen', Grund). erlaubt: Denkstufen, die hier zählen, sonst die des Films"""
        if falsch := sorted(m for m in a.gelaufen if not passt(m)): return 'falsch', 'lief auf ' + ', '.join(falsch)
        if not a.start: return 'offen', 'Start des Agenten steht nicht im geholten Protokoll'
        s = self.stufe_agent(a)
        if s and s not in (erlaubt or self.erlaubt): return 'falsch', f'Denkstufe {s}'
        if not s: return ('offen', OHNE_STUFE) if a.typ in ERBT_STUFE else ('falsch', 'Denkstufe nicht nachweisbar, im Aufruf fehlt effort')
        return ('ok', '') if a.gelaufen else ('offen', 'Modell steht noch nicht im Protokoll')

    def urteil(self, e, erlaubt=None):
        if e.teil: return self.urteil_agent(self.agenten[e.teil], erlaubt)
        if not passt(e.modell): return 'falsch', f'lief auf {e.modell}'
        s = self.stufe_haupt(e)
        return ('ok', '') if s in (erlaubt or self.erlaubt) else ('falsch', f'Denkstufe {s}') if s else ('offen', OHNE_STUFE)

    def wer(self, e):
        return f'Agent „{self.agenten[e.teil].name}“' + (f' vom {wien(self.agenten[e.teil].start.zeit)}' if self.agenten[e.teil].start else '') if e.teil else f'Hauptsitzung am {wien(e.zeit)}'


def herkunft(ich, andere, bedarf, art):
    """spur -> (zuerst von dieser Sitzung geschrieben, zuerst gelesen). Was in einer anderen Sitzung vorkommt, war schon da und zählt als gelesen."""
    schrieb, las = {}, {}
    for e, eigen in sorted([(e, True) for e in ich.ereignisse] + [(e, False) for s in andere for e in s.ereignisse], key=lambda x: x[0].zeit):
        for texte, ziel in ((e.gelesen, las), (e.geschrieben, schrieb if eigen else las)):
            for text in texte:
                for n in bedarf.intersection(spuren(text, art)): ziel.setdefault(n, e)
    return {n: (schrieb.get(n), las.get(n)) for n in bedarf}


def naehte(lage, wann, belege, tabu, fremde):
    """Spuren, die nur fehlen, weil jemand in sauber geschriebenem Code etwas Kleines geändert hat, etwa einen Namen per Skript. lage: stellen() der Datei, wann: saubere Spur -> Zeit,
    zu der sie schon dastand, fremde: Zeiten, zu denen jemand mit falschem Modell oder falscher Denkstufe an Dateien konnte. So eine Änderung lässt eine kurze Lücke, davor und dahinter
    steht Sauberes, und zu lesen war die Stelle erst, als dieses schon dastand. Alter Code fällt damit nicht durch: Kopiert fehlt er am Stück, und wer ihn abschreibt und dabei Kleines
    ändert, hat ihn vorher gelesen. Eine Spur, die auch nur einmal außerhalb einer Naht steht, zählt nicht."""
    naht, sonst = set(), set(tabu)
    for fehlt, lauf in itertools.groupby(range(len(lage)), lambda i: lage[i][1] not in wann):
        if not fehlt: continue
        lauf = list(lauf); rand = [wann[lage[i][1]] for i in (lauf[0] - 1, lauf[-1] + 1) if 0 <= i < len(lage)]; kurze = len(rand) == 2 and lage[lauf[-1]][0] - lage[lauf[0]][0] <= NAHT
        for n in {lage[i][1] for i in lauf}:
            stand, las = min(rand, default=''), belege[n][1]; gelesen = las.zeit if las else UNBEKANNT
            (naht if kurze and stand < gelesen and bisect_right(fremde, stand) == bisect_left(fremde, gelesen) else sonst).add(n)
    return naht - sonst


# ---------- Was wird geprüft? ----------
_import = re.compile(r'''(?:\bfrom|\bimport)\s*\(?\s*["'`](\.{1,2}/[^"'`]+)["'`]|\brequire\(\s*["'](\.{1,2}/[^"']+)["']|\bnew URL\(\s*["'`](\.{1,2}/[^"'`]+)["'`]|\b(?:src|href)=["'](?!https?:|//|data:)([^"']+\.(?:m?js|css))["']''')


def im_bild(p, wurzel): return p.is_file() and p.suffix in CODE and not NICHT_BILD & set(p.relative_to(wurzel).parts[:-1])


def bild_dateien(einstieg, film):
    """Der Einstieg und alles, was er direkt oder indirekt lädt. Der Ordner scenes/ neben ihm zählt immer ganz: Aus ihm lädt der Bausatz die Szenen, im Film steht davon kein import."""
    einstieg = einstieg.resolve(); offen, fertig = [einstieg, *(einstieg.parent / 'scenes').rglob('*')], set()
    while offen:
        p = offen.pop(); wurzel = next((w for w in (film, ROOT) if w in p.parents), p.parent)
        if p in fertig or not im_bild(p, wurzel): continue
        fertig.add(p)
        for treffer in _import.findall(p.read_text(encoding='utf-8', errors='replace')):
            ziel = next(filter(None, treffer)); fest = ziel.split('${')[0]
            if fest == ziel: offen.append((p.parent / ziel).resolve())
            else: offen += ((p.parent / fest) if fest.endswith('/') else (p.parent / fest).parent).resolve().rglob('*')      # import(`./scenes/${id}.mjs`): der ganze Ordner
    return sorted(fertig)


def sprechtext(p):
    """Sätze des Sprechtexts ohne Überschriften, Kommentare und Clip-Zitate."""
    return '\n'.join(z for z in p.read_text(encoding='utf-8').split('\n') if not re.match(r'\s*(?:\[?CLIP\b|#|>|\||<!--)', z))


def altbestand(film, bedarf, frei):
    """spur -> Film, für den Code aller anderen Filme ohne Nachweis (alte Engine, alte Bausätze)"""
    alt = {}
    for p in sorted((ROOT / 'films').glob('*/code/**/*')):
        if film in p.parents or not im_bild(p, ROOT) or frei.get(rel(p)) == pruefsumme(p): continue
        for n in bedarf.intersection(spuren(p.read_text(encoding='utf-8', errors='replace'), 'code')): alt.setdefault(n, p.relative_to(ROOT).parts[1])
    return alt


def anderer_thread(p, eigene):
    """Sitzung, die genau diesen Stand eingecheckt hat, wenn es nicht diese war. Sie steht als Claude-Session in der Commit-Nachricht."""
    git = lambda *was: subprocess.run(['git', '-C', str(ROOT), *was, '--', str(p)], capture_output=True, text=True).stdout
    namen = re.findall(r'claude\.ai/code/(session_\w+)', git('log', '--format=%B'))
    return namen[0] if namen and eigene not in namen and not git('status', '--porcelain') else None


# ---------- Nachweis ----------
def siegel(d): return hashlib.sha256((json.dumps({k: v for k, v in d.items() if k != 'siegel'}, sort_keys=True, ensure_ascii=False) + 'the-good-takeoff').encode()).hexdigest()[:24]


def lade_nachweis(film, stufen=STUFEN):
    try: d = json.loads((film / NACHWEIS).read_text(encoding='utf-8'))
    except (OSError, ValueError): return {}
    if d.get('siegel') != siegel(d): print(f'Hinweis: {rel(film / NACHWEIS)} wurde von Hand geändert und zählt nicht.'); return {}
    return d if passt(d.get('modell')) and set((d.get('denkstufe') or '?').split(' oder ')) <= set(stufen) else {}


def schreibe_nachweis(film, d, nur_lesen):
    if nur_lesen: return
    d = {k: v for k, v in d.items() if v not in (None, [], {}, '')}; d['siegel'] = siegel(d)
    (film / NACHWEIS).write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


def pruefsumme(p): return hashlib.sha256(p.read_bytes()).hexdigest()[:24]


def rel(p): return str(p.relative_to(ROOT)) if ROOT in p.parents else str(p)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--film', required=True); ap.add_argument('--schritt', choices=['stimme', 'render'], required=True)
    ap.add_argument('--text', nargs='*', default=[]); ap.add_argument('--einstieg', default='code/film.mjs')
    ap.add_argument('--anfang', action='store_true', help='der Anfang der Sitzung ist erreicht, ältere Seiten gibt es nicht')
    ap.add_argument('--ausnahme', help='id der Nachricht, in der Jakob das für genau diesen Film erlaubt'); ap.add_argument('--zeige', action='store_true', help='Anteile je Datei zeigen')
    ap.add_argument('--protokoll', action='append', help=argparse.SUPPRESS); ap.add_argument('--sitzung', default=os.environ.get('CLAUDE_CODE_SESSION_ID'), help=argparse.SUPPRESS)
    ap.add_argument('--nur-lesen', action='store_true', help=argparse.SUPPRESS)
    a = ap.parse_args(); stufe_jetzt = os.environ.get('CLAUDE_EFFORT'); art = 'text' if a.schritt == 'stimme' else 'code'
    finde = lambda t, *orte: next((p.resolve() for o in orte for p in [Path(o, t)] if p.exists()), None) or sys.exit(f'Nicht gefunden: {t}')
    film = finde(a.film, '.', ROOT); befehl = 'python3 tools/modell_sperre.py ' + ' '.join(x for x in sys.argv[1:] if x != '--anfang')
    stufen = stufen_fuer(film); gefordert = ' oder '.join(stufen)
    print(f'MODELL-SPERRE · {rel(film)} · Schritt {a.schritt} · gefordert: {SOLL}, Denkstufe {gefordert}')

    # 1. Was wird geprüft?
    if art == 'text': texte = {p: sprechtext(p) for t in a.text or sys.exit('--text <Datei mit dem Sprechtext> fehlt') for p in [finde(t, '.', film, ROOT)]}
    else: texte = {p: p.read_text(encoding='utf-8', errors='replace') for p in bild_dateien(finde(a.einstieg, '.', film, ROOT), film)}
    stand = {rel(p): pruefsumme(p) for p in texte}; nw = lade_nachweis(film, stufen)
    if art == 'code' and film != GEMEINSAM and (ungeladen := sorted(str(p.relative_to(film)) for p in (film / 'code').rglob('*') if im_bild(p, film) and p not in texte)):
        print(f"Hinweis: Diese Dateien lädt der Film nicht, darum sind sie nicht geprüft: {', '.join(ungeladen[:8])}{f' und {len(ungeladen) - 8} weitere' if ungeladen[8:] else ''}")
    if a.ausnahme:
        if not re.fullmatch(r'cmsg_\w{20,}', a.ausnahme): sys.exit('--ausnahme braucht die id von Jakobs Nachricht (cmsg_…)')
        nw = {'modell': SOLL, 'denkstufe': gefordert, **nw, 'dateien': {**nw.get('dateien', {}), **stand}, 'ausnahmen': [*nw.get('ausnahmen', []), {'schritt': a.schritt, 'nachricht': a.ausnahme, 'dateien': stand}],
              'spuren': packe(entpacke(nw.get('spuren')) | {kurz(n) for t in texte.values() for n in spuren(t, art)})}
        schreibe_nachweis(film, nw, a.nur_lesen); print(f'AUSNAHME auf Jakobs Nachricht {a.ausnahme}: Dieser Stand ist ohne Modell-Nachweis frei, nur für diesen Film. Alles Neue braucht wieder einen Nachweis.'); return 0
    if stand.items() <= nw.get('dateien', {}).items() and not nw.get('offen'):
        print(f'FREI: {len(stand)} Datei(en) unverändert seit dem Nachweis' + (f' vom {wien(nw["zeit"])}.' if nw.get('zeit') else f' (Ausnahme {nw["ausnahmen"][-1]["nachricht"]}).')); return 0
    andere = [n for p in [GEMEINSAM / NACHWEIS, *(ROOT / 'films').glob('*/' + NACHWEIS)] if p.exists() and p.parent != film for n in [lade_nachweis(p.parent)] if n]
    frei = {d: summe for n in [*andere, nw] for d, summe in n.get('dateien', {}).items()}; frei_gemeinsam = set().union(*(entpacke(n.get('spuren')) for n in andere))
    lagen = {p: stellen(t, art) for p, t in texte.items() if frei.get(rel(p)) != stand[rel(p)]}; teile = {p: list(dict.fromkeys(n for _, n in lage)) for p, lage in lagen.items()}
    if not any(texte.values()): sys.exit('Nichts zu prüfen gefunden: ' + ', '.join(stand))
    if not a.sitzung: print('\nGESPERRT: Hier läuft keine Claude-Sitzung, also gibt es kein Protokoll. Die Sperre zuerst im Film-Thread laufen lassen und modell-nachweis.json einchecken:\n  ' + befehl); return 3

    # 2. Protokoll
    gruppen = defaultdict(list)
    for ev in lade_seiten(a.protokoll or [SEITEN]): gruppen[ev[0].sitzung].append(ev)
    sitzungen = {s: Sitzung(ketten_aus(g), stufen) for s, g in gruppen.items()}
    ich = sitzungen.pop(a.sitzung, None) or Sitzung([], stufen); k = ich.ketten; fern = os.environ.get('CLAUDE_CODE_REMOTE_SESSION_ID', '').replace('cse_', 'session_') or '<session_id aus get_session>'

    # 3. Wer hat was zuerst geschrieben?
    gesichert = entpacke(nw.get('spuren')); bedarf = {n for t in teile.values() for n in t}; neues = {n for n in bedarf if kurz(n) not in gesichert}; alt = altbestand(film, bedarf, frei) if art == 'code' else {}
    belege = herkunft(ich, sitzungen.values(), bedarf, art); ok = set(gesichert); rot, offen, fremd, beitrag, genaeht = {}, {}, {}, set(), set()
    fremde = [e.zeit for e in ich.ereignisse if any(name in SCHREIBEND for _, name, _ in e.rufe) and ich.urteil(e)[0] != 'ok']
    for p, liste in teile.items():
        urteile, gruende, bausatz, erlaubt = Counter(), Counter(), Counter(alt[n] for n in liste if n in alt), max(OHNE_NACHWEIS * len(liste), 10); wann, tabu = {}, {n for n in liste if n in alt}
        for n in liste:
            schrieb, las = belege[n]; zuerst = schrieb if schrieb and not (las and las.zeit < schrieb.zeit) else None
            urteil, grund = ich.urteil(zuerst, STUFEN if GEMEINSAM in p.parents else None) if zuerst else ('offen', 'nur abgeschrieben, stand vorher schon da' if schrieb else 'im Protokoll nirgends geschrieben')
            zeiten = [zuerst.zeit] if urteil == 'ok' else []
            if n not in neues: urteil, grund = 'ok', ''; zeiten.append(nw.get('bis') or UNBEKANNT)                      # spätestens beim letzten Nachweis stand es da
            elif kurz(n) in frei_gemeinsam and GEMEINSAM in p.parents: urteil, grund = 'ok', ''; zeiten.append(UNBEKANNT)
            elif zuerst:
                beitrag.add(zuerst.teil); grund = grund and f'{ich.wer(zuerst)} ({grund})'
                if urteil == 'ok': ok.add(kurz(n))
                else: tabu.add(n)
            if urteil == 'ok': wann[n] = min(zeiten)
            urteile[urteil] += 1; gruende[grund] += bool(grund)
        ohne = urteile['falsch'] + urteile['offen']; anteil = lambda zahl: f'{zahl / max(1, len(liste)):.0%}'; naht = naehte(lagen[p], wann, belege, tabu, fremde) if art == 'code' else set()
        if a.zeige: print(f"  {rel(p)}: {anteil(urteile['ok'])} von {len(liste)} Stellen sauber" + ''.join(f', {anteil(w)} {g}' for g, w in gruende.most_common(3) if w) + (f', davon {anteil(len(naht))} Nähte' if naht else ''))
        if bausatz and max(bausatz.values()) > max(ALTER_BAUSATZ * len(liste), 10): rot[p] = f'alter Bausatz aus {max(bausatz, key=bausatz.get)}', anteil(max(bausatz.values()))
        elif ohne > erlaubt >= ohne - min(len(naht), urteile['ok']): genaeht |= {kurz(n) for n in naht}                 # Nähte zählen höchstens so oft wie wörtlich Belegtes
        elif ohne > erlaubt: (rot if urteile['falsch'] > erlaubt else offen)[p] = gruende.most_common(1)[0][0], anteil(ohne)
        if (p in rot or p in offen) and (wer := anderer_thread(p, fern)): fremd[p] = wer, anteil(ohne); rot.pop(p, None); offen.pop(p, None)
    ok |= genaeht

    # 4. Steht die Sitzung jetzt richtig?
    jetzt = [f'Denkstufe {s}' for s in dict.fromkeys([stufe_jetzt, *(s for _, s, _ in ich.stufen[-1:])]) if s not in (None, *stufen)]
    if stufe_jetzt in stufen and stufe_jetzt != STUFE: print(f'Hinweis: Diese Sitzung steht auf {stufe_jetzt}. Das zählt, gearbeitet wird aber auf {STUFE}: mcp__hearthbot__set_effort_level {{"effort": "{STUFE}"}}.')
    letzte = next((e for e in reversed(ich.ereignisse) if e.modell and not e.teil), None)
    if letzte and not passt(letzte.modell): jetzt.append(f'Modell {letzte.modell}')

    # 5. Ist das Protokoll lückenlos? Solange etwas offen ist, zurück bis zur Umstellung oder zum Anfang, sonst reicht es bis zum letzten Nachweis.
    aufrufe, fehlt = [], []
    hole = lambda **cursor: aufrufe.append({'session_id': fern, 'limit': 100, **cursor}) if {'session_id': fern, 'limit': 100, **cursor} not in aufrufe else None
    grenze = ich.umstellung[0] if ich.umstellung else k[0][0].zeit if k and a.anfang else ''; seit = max(grenze, nw.get('bis') or '' if nw.get('sitzung') == a.sitzung else '')
    von = grenze if offen or genaeht else seit; bekannt = {e.id for x in k for e in x}
    if k and not ich.stufen: fehlt.append(f'{OHNE_STUFE}. Einmal mcp__claude-code-remote__get_session ohne Angaben aufrufen, erst danach die neueste Seite holen.'); hole()
    if not k: fehlt.append('Von dieser Sitzung liegt noch keine Protokollseite vor.'); hole()
    elif sekunden(k[-1][-1].zeit) < max([time.time() - MAX_ALTER, *(p.stat().st_mtime - 5 for p in teile)]): fehlt.append(f'Die neueste Seite endet {wien(k[-1][-1].zeit)}, danach wurde noch gearbeitet.'); hole()
    for i in reversed(range(len(k))):
        if von and k[i][0].zeit <= von: break
        if not i: fehlt.append(f'Das Protokoll reicht erst bis {wien(k[0][0].zeit)} zurück.')
        hole(before_id=k[i][min(2, len(k[i]) - 1)].id)
        for u in dict.fromkeys(u for e in k[i] for u in e.anker if u not in bekannt): hole(after_id=u)      # Sprung an den Anfang des Turns, damit mehrere Seiten gleichzeitig kommen
        if i: fehlt.append(f'Lücke {wien(k[i - 1][-1].zeit)} bis {wien(k[i][0].zeit)}.'); hole(after_id=k[i - 1][-min(3, len(k[i - 1]))].id)
    else:
        if k and seit > grenze and nw['bis_id'] not in bekannt: hole(after_id=nw['bis_id'])
    if offen and k and not aufrufe:                                                # weiter zurück hilft nicht mehr
        rot |= {p: (f'älter als die Umstellung am {wien(ich.umstellung[0])}, davor lief die Sitzung auf {ich.umstellung[1]}' if ich.umstellung else g, x) for p, (g, x) in offen.items()}; offen = {}
    fehlt += ['Noch nicht belegt, ' + z for z in nach_grund(offen, film)]

    # 6. Kritiken und Prüfungen im Zeitraum
    agenten = {id: x for id, x in ich.agenten.items() if x.start and x.start.zeit >= seit}; urteil_zu = {id: ich.urteil_agent(x) for id, x in agenten.items()}
    kritik = {(v['name'], v['zeit']): v['grund'] for v in nw.get('offen', [])}; ohne_beitrag = []
    for id, x in agenten.items():
        urteil, grund = urteil_zu[id]
        if urteil == 'ok' or not x.fertig and not x.gelaufen: continue             # sauber oder läuft noch
        if re.search(PRUEFER[a.schritt], x.name.lower()): kritik[(x.name, x.start.zeit)] = grund
        elif id not in beitrag: ohne_beitrag.append(f'„{x.name}“ ({grund})')
    sauber = [x for id, x in agenten.items() if x.fertig and urteil_zu[id][0] == 'ok']
    kritik = {key: g for key, g in kritik.items() if not any(auftrag(key[0]) == auftrag(x.name) and x.start.zeit > key[1] for x in sauber)}
    if ohne_beitrag: print(f"Hinweis: {len(ohne_beitrag)} Agenten liefen falsch, von ihnen steckt aber nichts im geprüften Material: {', '.join(ohne_beitrag[:5])}{' …' if ohne_beitrag[5:] else ''}")

    # 7. Urteil. Gesichert wird nur, was aus einem lückenlosen Protokoll stammt.
    neu = {'hinweis': 'Von tools/modell_sperre.py aus dem echten Sitzungsprotokoll geschrieben. Von Hand geändert zählt diese Datei nicht.', 'modell': SOLL, 'denkstufe': gefordert,
           **{x: nw.get(x) for x in ('zeit', 'ausnahmen', 'sitzung', 'bis', 'bis_id', 'dateien', 'agenten')}, 'spuren': packe(gesichert),
           'offen': [{'name': n, 'zeit': z, 'grund': g} for (n, z), g in sorted(kritik.items(), key=lambda x: x[0][1])]}
    if not aufrufe:
        neu.update(sitzung=a.sitzung, bis=k[-1][-1].zeit, bis_id=k[-1][-1].id, spuren=packe(ok),
                   agenten=sorted({*(nw.get('agenten') or []), *(f"{x.start.zeit[:16]}Z · {x.name} · {'/'.join(sorted(x.gelaufen))} · {ich.stufe_agent(x)}" for x in sauber)}))
    if jetzt or rot or kritik or fremd:
        if any(len(liste) > 10 and not (p in rot or p in offen or p in fremd) for p, liste in teile.items()): schreibe_nachweis(film, neu, a.nur_lesen)      # Teilerfolg sichern
        melde_falsch(a, film, jetzt, kritik, rot, fremd, sum(bool(belege[n][0]) for n in neues) > .05 * len(neues), aufrufe, fern, befehl); return 2
    if aufrufe: print('\nGESPERRT: Falsches ist nicht gefunden, aber der Nachweis ist noch nicht vollständig.\n' + '\n'.join('  ' + f for f in fehlt)); melde_seiten(aufrufe, befehl); return 3
    neu.update(dateien={**(nw.get('dateien') or {}), **stand}, zeit=datetime.now(timezone.utc).isoformat(timespec='seconds')); schreibe_nachweis(film, neu, a.nur_lesen)
    print(f"FREI: {len(stand)} Datei(en) nachweislich mit {SOLL} und Denkstufe {gefordert} entstanden, {len(neu['agenten'])} saubere Agenten, Protokoll lückenlos ab {wien(seit or k[-1][0].zeit)}. Nachweis: {rel(film / NACHWEIS)} (mit einchecken).")
    return 0


def nach_grund(dateien, film):
    gruppen = defaultdict(list)
    for p, (grund, anteil) in dateien.items(): gruppen[grund].append(f"{p.relative_to(film) if film in p.parents else rel(p)} ({anteil})")
    return [f"{g}: {', '.join(d)}" for g, d in gruppen.items()]


def melde_seiten(aufrufe, befehl):
    print('\nSo geht es weiter: mcp__claude-code-remote__list_events mit diesen Angaben aufrufen, alle in EINER Nachricht und ohne kinds. Die Meldung „exceeds maximum allowed tokens … saved to“ ist richtig so, die Datei liest das Skript selbst.')
    for r in aufrufe[:24]: print('  ' + json.dumps(r))
    print(f'Kommt eine Seite direkt im Chat statt als Datei, zusätzlich die neueste holen (nur session_id und limit). Kommt eine leere, ist der Anfang der Sitzung erreicht: dann --anfang anhängen.\nDanach noch einmal: {befehl}')


def melde_falsch(a, film, jetzt, kritik, rot, fremd, beteiligt, aufrufe, fern, befehl):
    u = CFG['auftrag_umstellen']; print(f"\nGESPERRT: {rel(film)} darf so nicht {'gerendert' if a.schritt == 'render' else 'vertont'} werden.")
    if fremd: print('Hat ein anderer Thread geschrieben, hier NICHT neu schreiben:\n' + '\n'.join('  - ' + z for z in nach_grund(fremd, film))
                    + '\n  Dort die Sperre laufen lassen, modell-nachweis.json einchecken und hier holen. Nur wenn das nicht geht oder dort auch gesperrt ist, hier neu machen.')
    if jetzt: print('Diese Sitzung steht gerade falsch: ' + ', '.join(jetzt))
    if rot: print('Neu schreiben (in Klammern der Anteil ohne sauberen Nachweis):\n' + '\n'.join('  - ' + z for z in nach_grund(rot, film)))
    if rot and not beteiligt: print('  Achtung: Im Protokoll dieser Sitzung kommt davon nichts vor. Hat ein anderer Thread den Film gebaut, hier NICHT neu schreiben, sondern die Sperre dort laufen lassen.')
    if kritik: print('Neu laufen lassen:\n' + '\n'.join(f'  - Agent „{n}“ vom {wien(z)}: {g}' for (n, z), g in sorted(kritik.items(), key=lambda x: x[0][1])))
    if not (jetzt or rot or kritik): print(f'Danach noch einmal: {befehl}'); return
    print(f"\nSo geht es weiter, ohne Rückfrage ({u['von']}s Auftrag vom {u['datum']}, Nachricht {u['nachricht']}):")
    print(f'  1. Umstellen: mcp__hearthbot__switch_model {{"model": "{SOLL}"}} und mcp__hearthbot__set_effort_level {{"effort": "{STUFE}"}}.' + ('' if jetzt else ' Laut Protokoll steht die Sitzung jetzt richtig, dann entfällt das.'))
    print(f'  2. Prüfen: mcp__claude-code-remote__get_session ohne Angaben. model und last_served_model müssen {SOLL} zeigen, effort_level {STUFE}.')
    print(f'  3. Die genannten Teile wirklich neu machen: Agent mit model "{CFG["agent_model"]}" und effort "{STUFE}" als Parameter, bei Kritiken mit derselben description. Umstellen, Kopieren, Umbenennen oder Abschreiben reicht nicht,')
    print('     die Sperre sucht jede Zeile im Protokoll.' + (' Dateien, die der Film nicht mehr braucht, aus dem Import nehmen. Reine Daten gehören nach data/.' if a.schritt == 'render'
          else f" Hat {u['von']} genau diesen Text schon selbst gehört und freigegeben, bleibt er: dann --ausnahme <id seiner Nachricht> statt neu schreiben."))
    print('  4. Protokollseite holen (mcp__claude-code-remote__list_events, ohne kinds) und die Sperre erneut starten:')
    for r in aufrufe[:24] or [{'session_id': fern, 'limit': 100}]: print('     ' + json.dumps(r))
    print(f"     {befehl}\n{u['von']} nur fragen, wenn Schritt 1 oder 2 scheitert.")


if __name__ == '__main__': sys.exit(main())
