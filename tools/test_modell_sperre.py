#!/usr/bin/env python3
"""Tests für die Modell-Sperre mit künstlichen Protokollseiten. Nach jeder Änderung an tools/modell_sperre.py laufen lassen:  python3 tools/test_modell_sperre.py"""
import json, os, random, shutil, subprocess, sys, tempfile, unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER))
import modell_sperre
CFG = json.loads((HIER.parent / 'regeln/modell.json').read_text(encoding='utf-8'))
SOLL, STUFE, ALT = CFG['modell'], CFG['denkstufe'], 'claude-opus-5-5'
JAKOB = 'cmsg_' + '0' * 24                                                          # erfundene Nachricht für den Test der Ausnahme


def wort(z): return ''.join(z.choice('bdfglmnprst') + z.choice('aeiou') for _ in range(4))


def code(handschrift, name='szene'):
    z = random.Random(handschrift)
    return f'export function {name}(ctx, t) {{\n' + ''.join(f'  ctx.{wort(z)}({wort(z)} + t, {wort(z)} * t, {wort(z)}({wort(z)}, {wort(z)}));\n' for _ in range(40)) + '}\n'


def text(handschrift):
    z = random.Random(handschrift)
    return '\n\n'.join(' '.join(wort(z) for _ in range(12)).capitalize() + '.' for _ in range(12)) + '\n'


class Protokoll:
    """Baut Ereignisse so auf, wie list_events sie liefert, und legt sie als überlappende Seiten ab."""
    def __init__(self): self.zeit, self.liste, self.allein, self.seite = datetime.now(timezone.utc) - timedelta(minutes=5), [], False, 10

    def plus(self, art, teil=None, **inhalt):
        if art != 'system' and len(self.liste) % 5 == 0 and not self.allein: self.plus('system', subtype='status')      # arbeitet ein Agent lange allein, gibt es keine Systemereignisse
        self.zeit += timedelta(seconds=1)
        self.liste.append({'created_at': self.zeit.strftime('%Y-%m-%dT%H:%M:%S.%fZ'), art: {'uuid': f'e{len(self.liste)}', 'session_id': 'S', 'parent_tool_use_id': teil, **inhalt}})

    def ruft(self, name, eingabe, modell=SOLL, teil=None):
        id = f'toolu_{len(self.liste)}'
        self.plus('assistant', teil, message={'id': f'msg_{id}', 'model': modell, 'content': [{'type': 'tool_use', 'id': id, 'name': name, 'input': eingabe}]}); return id

    def ergebnis(self, id, inhalt, teil=None, lief=None):
        self.plus('user', teil, message={'content': [{'type': 'tool_result', 'tool_use_id': id, 'content': inhalt}]}, tool_use_result={'resolvedModel': lief} if lief else None)

    def misst(self, stufe):
        self.ergebnis(self.ruft('mcp__claude-code-remote__get_session', {}), json.dumps({'ccr': {'session_context': {'model': SOLL, 'effort_level': stufe}}}))

    def stellt_um(self):
        self.plus('control_request', request={'subtype': 'set_model', 'model': SOLL + '[1m]'})
        self.plus('control_request', request={'subtype': 'apply_flag_settings', 'settings': {'effortLevel': STUFE}})

    def schreibt(self, inhalt, modell=SOLL, teil=None): self.ruft('Write', {'file_path': 'neu', 'content': inhalt}, modell, teil)

    def zeigt(self, inhalt): self.ergebnis(self.ruft('Bash', {'command': 'cat a.mjs'}), inhalt)

    def agent(self, name, schreibt='', liest='', modell=SOLL, tut='', **eingabe):
        id = self.ruft('Agent', {'description': name, 'prompt': 'Bau das bitte.', 'model': 'opus', 'subagent_type': 'general-purpose', **eingabe}, modell)
        if liest: self.ergebnis(self.ruft('Read', {'file_path': 'alt'}, modell, id), liest, id)
        if tut: self.ruft('Bash', {'command': tut}, modell, id)
        self.schreibt(schreibt, modell, id); self.ergebnis(id, 'fertig', lief=modell)

    def holt(self, nr, **eingabe):
        self.ergebnis(self.ruft('mcp__claude-code-remote__list_events', {'session_id': 'S', 'limit': 100, **eingabe}), f'Error: result exceeds maximum allowed tokens. Output has been saved to /tmp/x/{nr:03d}-list_events.txt.')

    def seiten(self, ordner, fehlt=()):
        shutil.rmtree(ordner, ignore_errors=True); ordner.mkdir()
        for nr, a in enumerate(range(0, len(self.liste), self.seite * 7 // 10)):
            daten = self.liste[a:a + self.seite]; erste, letzte = (next(v['uuid'] for k, v in e.items() if k != 'created_at') for e in (daten[0], daten[-1]))
            if nr not in fehlt: (ordner / f'{nr:03d}-list_events.txt').write_text('saved to\n' + json.dumps({'ccr': {'data': daten, 'first_id': erste, 'last_id': letzte}}), encoding='utf-8')


class Sperre(unittest.TestCase):
    def setUp(self):
        self.repo = Path(tempfile.mkdtemp(prefix='sperre-')); self.addCleanup(shutil.rmtree, self.repo); self.p = Protokoll(); self.p.misst(STUFE)
        for d in ('tools/modell_sperre.py', 'tools/modell_sperre.mjs', 'regeln/modell.json'): (self.repo / d).parent.mkdir(exist_ok=True); shutil.copy(HIER.parent / d, self.repo / d)
        self.film = self.repo / 'films/1-test'; self.datei('code/film.mjs', "export const build = () => import('./scenes/a.mjs');\n")

    def datei(self, pfad, inhalt):
        p = self.film / pfad; p.parent.mkdir(parents=True, exist_ok=True); p.write_text(inhalt, encoding='utf-8'); os.utime(p, (0, 0))

    def lauf(self, *mehr, schritt='render', sitzung='S', stufe=STUFE, fehlt=(), endet=0, sagt=''):
        self.p.seiten(self.repo / 'seiten', fehlt); umgebung = {k: v for k, v in os.environ.items() if not k.startswith('CLAUDE')}
        if sitzung: umgebung |= {'CLAUDE_CODE_SESSION_ID': sitzung, 'CLAUDE_CODE_REMOTE_SESSION_ID': 'cse_1', 'CLAUDE_EFFORT': stufe}
        r = subprocess.run([sys.executable, self.repo / 'tools/modell_sperre.py', '--film', 'films/1-test', '--schritt', schritt, '--protokoll', self.repo / 'seiten/*.txt', *mehr], cwd=self.repo, env=umgebung, capture_output=True, text=True)
        self.assertEqual((r.returncode, r.stderr), (endet, ''), r.stdout); self.assertIn(sagt, r.stdout); return r.stdout

    # ---------- läuft durch ----------
    def test_sauberer_agent_ist_frei_und_danach_sofort(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.datei('code/scenes/a.mjs', code(1))
        self.lauf(endet=3, sagt='reicht erst bis'); self.lauf('--anfang', sagt='FREI'); self.lauf(sitzung=None, sagt='unverändert seit dem Nachweis')

    def test_kleine_aenderung_bleibt_frei(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.datei('code/scenes/a.mjs', code(1).replace('ctx.', 'bild.', 5)); self.lauf('--anfang', sagt='FREI')

    def test_viele_kleine_aenderungen_per_skript_sind_naehte(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); neu = code(1).replace('ctx.', 'bild.', 25); self.datei('code/scenes/a.mjs', neu); self.assertIn('Nähte', self.lauf('--anfang', '--zeige', '--nur-lesen', sagt='FREI'))
        self.p.zeigt(neu); self.p.schreibt(neu); self.lauf('--anfang', sagt='FREI'); neu = neu.replace(' + t', ' + zeit', 25); self.datei('code/scenes/a.mjs', neu); self.lauf('--anfang', sagt='FREI')

    def test_naehte_brauchen_das_ganze_protokoll(self):
        for i in range(1, 4): self.p.agent(f'Szene {i} bauen', code(i), effort=STUFE)
        self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', sagt='FREI'); [self.p.agent(f'Szene {i} bauen', code(i), effort=STUFE) for i in range(4, 12)]; self.p.misst(STUFE)
        self.datei('code/scenes/a.mjs', code(1) + code(9)); self.lauf('--nur-lesen', fehlt=(0,), sagt='FREI')
        self.datei('code/scenes/a.mjs', code(1).replace('ctx.', 'bild.', 25)); self.lauf(fehlt=(0,), endet=3, sagt='reicht erst bis'); self.lauf('--anfang', sagt='FREI')

    def test_zu_dichte_aenderungen_sind_keine_naehte(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.datei('code/scenes/a.mjs', code(1).replace('ctx.', 'bild.').replace(' + t', ' + zeit').replace(' * t', ' * zeit')); self.lauf('--anfang', endet=2, sagt='nirgends geschrieben')

    def test_naht_nur_wenn_niemand_falsches_an_dateien_war(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.p.agent('Namen ändern', tut="sed -i 's/ctx/bild/' a.mjs", effort='medium'); self.datei('code/scenes/a.mjs', code(1).replace('ctx.', 'bild.', 25)); self.lauf('--anfang', endet=2, sagt='nirgends geschrieben')

    def test_alter_code_mit_kleinen_aenderungen(self):
        neu = code(1).replace('ctx.', 'bild.', 25); self.p.agent('Szene bauen', neu, liest=code(1), effort=STUFE); self.datei('code/scenes/a.mjs', neu); self.lauf('--anfang', endet=2, sagt='nur abgeschrieben')

    def test_alter_block_zwischen_sauberem_code(self):
        self.p.agent('Szene bauen', code(1) + code(2), effort=STUFE); self.datei('code/scenes/a.mjs', code(1) + code(3) + code(2)); self.lauf('--anfang', endet=2, sagt='nirgends geschrieben')

    def test_agent_ohne_effort_erbt_die_hauptsitzung(self):
        self.p.agent('Szene bauen', code(1)); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', sagt='FREI')

    def test_nachweis_als_abstaende_und_in_der_alten_form(self):
        werte = {modell_sperre.kurz(str(i)) for i in range(50000)}; neu = modell_sperre.packe(werte); alt = ''.join(sorted(werte))
        self.assertEqual((modell_sperre.entpacke(neu), modell_sperre.entpacke(alt), modell_sperre.entpacke(modell_sperre.packe(set()))), (werte, werte, set())); self.assertLess(len(neu), .6 * len(alt))

    # ---------- wird gestoppt ----------
    def test_agent_auf_medium(self):
        self.p.agent('Szene bauen', code(1), effort='medium'); self.datei('code/scenes/a.mjs', code(1))
        meldung = self.lauf('--anfang', endet=2, sagt='Agent „Szene bauen“'); [self.assertIn(x, meldung) for x in ('Denkstufe medium', 'switch_model', 'set_effort_level', 'get_session', CFG['auftrag_umstellen']['nachricht'])]

    def test_agent_lief_auf_altem_modell(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE, modell=ALT); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', endet=2, sagt=f'lief auf {ALT}')

    def test_hauptsitzung_auf_medium(self):
        self.p.misst('medium'); self.p.schreibt(code(1)); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', stufe='medium', endet=2, sagt='Diese Sitzung steht gerade falsch: Denkstufe medium')

    def test_was_die_hauptsitzung_auf_medium_schrieb_bleibt_gesperrt(self):
        self.p.misst('medium'); self.p.schreibt(code(1)); self.p.stellt_um(); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', endet=2, sagt='(Denkstufe medium)')

    def test_altes_besteht_nicht_durch_umstellen(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE, modell=ALT); self.p.stellt_um(); self.p.misst(STUFE); self.datei('code/scenes/a.mjs', code(1)); self.lauf(endet=2, sagt='code/scenes/a.mjs')
        self.p.agent('Szene neu bauen', code(2), effort=STUFE); self.datei('code/scenes/a.mjs', code(2)); self.lauf(sagt='FREI')

    def test_abschreiben_hilft_nicht(self):
        self.p.agent('Szene bauen', code(1), liest=code(1), effort=STUFE); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', endet=2, sagt='nur abgeschrieben')

    def test_bausatz_aus_altem_film(self):
        self.p.agent('Szene bauen', code(1) + code(2), effort=STUFE); self.datei('code/scenes/a.mjs', code(1) + code(2)); self.datei('../2-alt/code/lib/kit.mjs', code(2)); self.lauf('--anfang', endet=2, sagt='alter Bausatz aus 2-alt')

    def test_luecke_im_protokoll(self):
        for i in range(12): self.p.agent(f'Szene {i} bauen', code(i), effort=STUFE)
        self.datei('code/scenes/a.mjs', code(11)); self.lauf('--anfang', fehlt=(3,), endet=3, sagt='Lücke'); self.lauf('--anfang', sagt='FREI')

    def test_langer_agent_ohne_systemereignisse(self):
        self.p.allein = True; [self.p.agent(f'Szene {i} bauen', code(i), effort=STUFE) for i in range(12)]; self.p.allein = False; self.p.agent('Szene 12 bauen', code(12), effort=STUFE)
        self.datei('code/scenes/a.mjs', code(11)); self.lauf('--anfang', endet=3, sagt='Lücke'); [self.p.holt(nr) for nr in range(len(self.p.liste) // 7)]; self.lauf('--anfang', sagt='FREI')

    def test_volle_seite_zaehlt_auch_ohne_aufruf(self):
        self.p.seite = 100; self.p.allein = True; self.p.agent('Szene bauen', code(1), effort=STUFE); [self.p.schreibt('kurz') for _ in range(250)]; self.p.allein = False; [self.p.schreibt('kurz') for _ in range(9)]
        self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', sagt='FREI')

    def test_mit_kinds_geholte_seite_hat_loecher(self):
        for i in range(12): self.p.agent(f'Szene {i} bauen', code(i), effort=STUFE)
        self.datei('code/scenes/a.mjs', code(11)); self.p.holt(3); self.lauf('--anfang', sagt='FREI'); (self.film / 'modell-nachweis.json').unlink()
        self.p.liste = [e for e in self.p.liste if '003-list_events' not in json.dumps(e)]; self.p.holt(3, kinds=['assistant', 'system']); self.lauf('--anfang', endet=3, sagt='Lücke')

    def test_falsche_kritik_muss_neu_laufen(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.p.agent('Motion-Kritik P1', 'Note 8', effort='medium'); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', endet=2, sagt='Agent „Motion-Kritik P1“')
        self.p.agent('Motion-Kritik P1 Runde 2', 'Note 8', effort=STUFE); self.lauf('--anfang', sagt='FREI')

    def test_sprechtext_und_ausnahme(self):
        self.p.agent('Skript schreiben', text(1), modell='claude-fable-5-2', effort=STUFE); self.datei('skript/vo.txt', text(1)); wahl = ('--text', 'skript/vo.txt', '--anfang')
        self.lauf(*wahl, schritt='stimme', endet=2, sagt='lief auf claude-fable-5-2'); self.lauf(*wahl, '--ausnahme', JAKOB, schritt='stimme', sagt='AUSNAHME'); self.lauf(*wahl, schritt='stimme', sagt=JAKOB)
        self.datei('skript/vo.txt', text(1) + text(2)); self.p.agent('Skript ergänzen', text(2), effort='medium'); self.lauf(*wahl, schritt='stimme', endet=2, sagt='Denkstufe medium')

    def test_nachweis_von_hand_zaehlt_nicht(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', sagt='FREI'); n = self.film / 'modell-nachweis.json'
        self.datei('code/scenes/a.mjs', code(2)); d = json.loads(n.read_text()); d['dateien'] = {k: '0' for k in d['dateien']}; n.write_text(json.dumps(d)); self.lauf(sitzung=None, endet=3, sagt='von Hand geändert')

    def test_film_aus_anderem_thread_nicht_neu_schreiben(self):
        self.datei('code/scenes/a.mjs', code(1)); self.assertIn('hier NICHT neu schreiben, sondern die Sperre dort', self.lauf('--anfang', endet=2)); git = lambda *was: subprocess.run(['git', '-c', 'user.name=t', '-c', 'user.email=t@example.com', *was], cwd=self.repo, check=True, capture_output=True)
        git('init', '-q'); git('add', 'films'); git('commit', '-qm', 'Film\n\nClaude-Session: https://claude.ai/code/session_ANDERE'); meldung = self.lauf('--anfang', endet=2, sagt='session_ANDERE: code/scenes/a.mjs')
        self.assertNotIn('Neu schreiben (', meldung); self.assertFalse((self.film / 'modell-nachweis.json').exists())

    def test_gemeinsamer_bausatz_hat_einen_nachweis_fuer_alle_filme(self):
        self.datei('../../bausatz/index.mjs', "export * from './figur.mjs';\n"); self.datei('../../bausatz/figur.mjs', code(5, 'figur')); self.datei('code/scenes/a.mjs', code(1))
        self.datei('code/film.mjs', "import { figur } from '../../../bausatz/index.mjs';\nexport const build = () => import('./scenes/a.mjs');\n"); bausatz = ('--film', 'bausatz', '--einstieg', 'index.mjs', '--anfang')
        self.p.agent('Szene bauen', code(1), effort=STUFE); film_thread = self.p; self.lauf('--anfang', endet=2, sagt='bausatz/figur.mjs')
        self.p = Protokoll(); self.p.misst(STUFE); self.p.agent('Bausatz schreiben', code(5, 'figur'), effort=STUFE); self.lauf(*bausatz, sagt='FREI: 2 Datei(en)')
        self.p = film_thread; self.lauf('--anfang', sagt='FREI: 4 Datei(en)')
        self.datei('../../bausatz/figur.mjs', code(5, 'figur') + code(6, 'hand')); self.lauf('--anfang', endet=2, sagt='bausatz/figur.mjs (50%)')

    def test_szenen_die_der_bausatz_laedt(self):
        self.datei('../../bausatz/index.mjs', 'export const createFilm = async ({ dir, chunks }) => Promise.all(chunks.map((name) => import(new URL(`scenes/${name}.mjs`, dir))));\n')
        self.datei('code/film.mjs', "import { createFilm } from '../../../bausatz/index.mjs';\nexport const build = () => createFilm({ dir: import.meta.url, chunks: ['a'] });\n")
        self.datei('code/lib/alt.mjs', code(3)); self.datei('code/scenes/a.mjs', code(1)); self.p.agent('Szene bauen', code(1), effort=STUFE, modell=ALT); self.lauf('--anfang', endet=2, sagt='code/scenes/a.mjs')
        self.p.agent('Szene neu bauen', code(2), effort=STUFE); self.datei('code/scenes/a.mjs', code(2)); self.assertIn('nicht geprüft: code/lib/alt.mjs', self.lauf('--anfang', sagt='FREI: 3 Datei(en)'))

    def test_film_ausnahme_gilt_nur_fuer_diesen_film_und_nie_fuer_den_bausatz(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.p.agent('Szene 2 bauen', code(2), effort='medium'); self.p.agent('Szene 3 bauen', code(3), effort='low')
        self.datei('code/scenes/a.mjs', code(1)); self.datei('code/scenes/b.mjs', code(2)); self.lauf('--anfang', endet=2, sagt='Denkstufe medium')
        ziel = self.repo / 'regeln/modell.json'; mit = lambda nr: ziel.write_text(json.dumps({**CFG, 'film_ausnahmen': {nr: {'auch_denkstufen': ['medium']}}}), encoding='utf-8')
        mit('2'); self.lauf('--anfang', endet=2, sagt='Denkstufe medium')
        mit('1'); self.datei('code/scenes/c.mjs', code(3)); self.lauf('--anfang', endet=2, sagt='Denkstufe low'); (self.film / 'code/scenes/c.mjs').unlink()
        self.lauf('--anfang', sagt=f'Denkstufe {' oder '.join([STUFE, *CFG.get('auch_denkstufen', [])])} oder medium entstanden'); self.lauf(stufe='medium', sagt='unverändert seit dem Nachweis')
        self.datei('code/film.mjs', "import '../../../bausatz/figur.mjs';\nexport const build = () => import('./scenes/a.mjs');\n"); self.datei('../../bausatz/figur.mjs', code(5, 'figur'))
        self.p.agent('Bausatz schreiben', code(5, 'figur'), effort='medium'); self.lauf('--anfang', endet=2, sagt='bausatz/figur.mjs')
        (self.repo / 'bausatz/figur.mjs').unlink(); self.datei('code/film.mjs', "export const build = () => import('./scenes/a.mjs');\n")
        mit('2'); self.lauf('--anfang', endet=2, sagt='Denkstufe medium')

    def test_fruehere_denkstufe_bleibt_ueberall_gueltig(self):
        ziel = self.repo / 'regeln/modell.json'; mit = lambda **neu: ziel.write_text(json.dumps({**CFG, 'film_ausnahmen': {}, **neu}), encoding='utf-8')
        mit(denkstufe='max', auch_denkstufen=[]); self.p.agent('Szene bauen', code(1), effort='max'); self.p.agent('Bausatz schreiben', code(5, 'figur'), effort='max'); self.p.misst('max')
        self.datei('code/film.mjs', "import '../../../bausatz/figur.mjs';\nexport const build = () => import('./scenes/a.mjs');\n"); self.datei('../../bausatz/figur.mjs', code(5, 'figur')); self.datei('code/scenes/a.mjs', code(1))
        self.lauf('--anfang', stufe='max', sagt='Denkstufe max entstanden')
        mit(denkstufe='high', auch_denkstufen=[]); self.lauf('--anfang', stufe='high', endet=2, sagt='Denkstufe max')
        mit(denkstufe='high', auch_denkstufen=['max']); self.lauf(stufe='high', sagt='unverändert seit dem Nachweis')
        (self.film / 'modell-nachweis.json').unlink(); self.p.agent('Szene 2 bauen', code(2), effort='high'); self.datei('code/scenes/b.mjs', code(2)); self.p.misst('high')
        self.lauf('--anfang', stufe='high', sagt='Denkstufe high oder max entstanden')

    def test_ohne_sitzung_und_ohne_nachweis(self): self.datei('code/scenes/a.mjs', code(1)); self.lauf(sitzung=None, endet=3, sagt='keine Claude-Sitzung')

    def test_modellwechsel_nur_in_einer_datei(self):
        self.p.agent('Szene bauen', code(1), effort=STUFE); self.datei('code/scenes/a.mjs', code(1)); self.lauf('--anfang', sagt='FREI'); ziel = self.repo / 'regeln/modell.json'
        ziel.write_text(json.dumps({**CFG, 'modell': 'claude-opus-9'})); self.lauf('--anfang', endet=2, sagt=f'lief auf {SOLL}'); ziel.write_text(json.dumps({**CFG, 'modell': 'claude-opus-9', 'auch_erlaubt': [SOLL]})); self.lauf('--anfang', sagt='FREI')

    def test_helfer_fuer_render_skripte(self):
        self.datei('code/scenes/a.mjs', code(1)); start = "import {{ modellSperre }} from './tools/modell_sperre.mjs'; modellSperre('films/1-test/code/film.mjs', {}); console.log('RENDER LÄUFT');"
        lauf = lambda wahl: subprocess.run(['node', '--input-type=module', '-e', start.format(wahl)], cwd=self.repo, env={k: v for k, v in os.environ.items() if not k.startswith('CLAUDE')}, capture_output=True, text=True)
        zu, vorschau = lauf('{}'), lauf('{ vorschau: true }'); self.assertEqual((zu.returncode, vorschau.returncode), (3, 0)); self.assertNotIn('RENDER LÄUFT', zu.stdout); self.assertIn('RENDER LÄUFT', vorschau.stdout)


if __name__ == '__main__': unittest.main()
