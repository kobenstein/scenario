#!/usr/bin/env python3
"""Titel und Beschreibung eines Films in weiteren Sprachen setzen (YouTube: "localizations").

  python3 tools/uebersetzung_setzen.py VIDEO_ID de "Titel" beschreibung-de.txt es "Titel" beschreibung-es.txt [--setzen]

Ohne --setzen wird nur gezeigt, was sich ändern würde. Englisch und jede Sprache, die schon da ist, wird mitgeschickt,
weil die API den ganzen Teil ersetzt. Der englische Titel, der Termin und ein gespeicherter Test bleiben, wie sie sind.
Nur mit Jakobs Freigabe (REGELN §8.5) und am besten vor dem Erscheinen: Danach läuft der Thumbnail-Test."""
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_descriptions as yt

PARTS = 'snippet,status,localizations'


def read(vid):
    return yt.api('videos', {'part': PARTS, 'id': vid})['items'][0]


def main():
    args = [a for a in sys.argv[1:] if a != '--setzen']
    vid, rest = args[0], args[1:]
    if not rest or len(rest) % 3:
        sys.exit(__doc__)
    yt.TOKEN = yt.token()
    before = read(vid)
    if before['snippet']['channelId'] != yt.CHANNEL:
        sys.exit('Falscher Kanal, nichts geändert.')
    want = {k: dict(v) for k, v in (before.get('localizations') or {}).items()}
    main_lang = before['snippet']['defaultLanguage']
    want.setdefault(main_lang, {'title': before['snippet']['title'], 'description': before['snippet']['description']})
    for lang, title, path in zip(rest[::3], rest[1::3], rest[2::3]):
        text = Path(path).read_text(encoding='utf-8').strip()
        if lang == main_lang:
            sys.exit('Die Hauptsprache ändert dieses Skript nicht.')
        if len(title) > 100 or len(text.encode()) > 5000:
            sys.exit(f'{lang}: Titel {len(title)} Zeichen, Beschreibung {len(text.encode())} Bytes, erlaubt sind 100 und 5000.')
        want[lang] = {'title': title, 'description': text}
    print(vid, before['snippet']['title'], '|', before['status']['privacyStatus'], before['status'].get('publishAt', ''))
    for lang, v in want.items():
        old = (before.get('localizations') or {}).get(lang)
        print(f"  {lang}: {'bleibt' if old == v else 'neu' if not old else 'geändert'} | {v['title']} | {len(v['description'])} Zeichen")
    if '--setzen' not in sys.argv:
        return print('Nur gezeigt. Mit --setzen wird es geschrieben.')
    yt.api('videos', {'part': 'localizations'}, 'PUT', {'id': vid, 'localizations': want})
    good = 0
    for _ in range(6):          # die API liefert nach einer Änderung noch eine Weile alte Stände
        time.sleep(6)
        now = read(vid)
        same = {k: {'title': v['title'], 'description': v['description'].strip()} for k, v in now.get('localizations', {}).items()} == {
            k: {'title': v['title'], 'description': v['description'].strip()} for k, v in want.items()}
        calm = all(now['snippet'][k] == before['snippet'][k] for k in ('title', 'description')) and now['status'].get('publishAt') == before['status'].get('publishAt')
        good += same and calm
    print(f'Nachgelesen: {good} von 6 Antworten stimmen, auch der englische Titel, die Beschreibung und der Termin.')
    sys.exit(0 if good >= 5 else 1)


if __name__ == '__main__':
    main()
