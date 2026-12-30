#!/usr/bin/env python3
"""Baut den Texter-Brief genau aus den sieben Teilen, die der Skill good-takeoff-skript erlaubt."""
import re,pathlib
R=pathlib.Path('/home/user/scenario'); F=R/'films/132-perfect-political-party/skript'
sk=(R/'regeln/skills/good-takeoff-skript/SKILL.md').read_text()
teil1=re.search(r'\n## Für den Texter\n(.*?)\n## Zuschauer-Kritiker',sk,re.S).group(1).strip()
vibe=(R/'regeln/vibe-brief.md').read_text().strip()
g=(F/'GERUEST-3.md').read_text()
def ab(a,b): return re.search(r'\n## '+a+r'\n(.*?)(?=\n## '+b+')',g,re.S).group(1).strip()
fund=ab('Fundament','Das eine Mittel'); mittel=ab('Das eine Mittel des Films: Namen zudecken','Die Kette'); kette=ab('Die Kette der Fragen','Haltung'); halt=ab('Haltung','Stelle zum'); ube=ab(r'Stelle zum Grundeinkommen \(Jakob 30\.12\.: „ok so is gut“, fast wörtlich lassen\)','Unterschied')
fz=(F/'faktenzettel-3.md').read_text().split('\n---\n')[0].strip()
out=f"""# Texter-Brief, Film #132

**Haupttitel:** 3 AIs Invented the Perfect Political Party for the US
**Bildtext auf dem Thumbnail:** AI INVENTED A POLITICAL PARTY
**Umfang:** So lang, wie die Geschichte ihn braucht, erwartet werden etwa 3.000 bis 3.500 Wörter mit Clips. Nicht auffüllen, nicht darauf kürzen. Vier Stationen.
**Erzähler:** ein Ich-Erzähler, der den Versuch selbst gemacht hat. „Du“ bleibt die Hauptperson.
**Arbeitssprache dieses Briefs:** Deutsch. **Der Sprechtext ist Englisch** (amerikanisch, gesprochen, einfache Wörter).

---

## 1. Für den Texter (Handwerk)

{teil1}

*Ergänzung nur für diesen Film: Der Erzähler sagt hier „I“, weil er den Versuch selbst gemacht hat. Das gilt auch dort, wo oben „ohne I“ steht. „Artificial intelligence“ wird immer ausgeschrieben, nie „AI“.*

---

## 2. Vibe

{vibe}

---

## 3. Fundament dieses Films

{fund}

### Das eine Mittel des Films: Namen zudecken
{mittel}

---

## 4. Gerüst

{kette}

### Haltung
{halt}

### Stelle zum Grundeinkommen (vom Auftraggeber so freigegeben, fast wörtlich lassen, höchstens an den Übergängen glätten)
{ube.split(chr(10)+chr(10))[0]}

---

## 5. Faktenzettel

Du musst nicht alles benutzen. Die Kennungen kommen nicht in den Text. Was unter „Never say“ steht, gilt streng.

{fz}
"""
(F/'texter-brief-3.md').write_text(out)
print(len(out.split()),'Wörter')
