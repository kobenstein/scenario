# #63 am iMac: Master sichern + Studio-Schritte

Regel: alles NUR auf der Festplatte „Jakob - 6A“. Nichts auf die interne Platte (auch nicht ~/Downloads oder /tmp).
Niemals Schlüsselbund, Browser-Cookies oder Passwörter lesen; wenn Chrome nicht verbunden ist, sofort abbrechen und melden.

## 1. Master zusammensetzen (Terminal)
Teile-Liste: master-teile.txt (in diesem Ordner, 20 Zeilen „Nr URL“). Teile 14–19 sind .gz.

```bash
Z="/Volumes/Jakob - 6A/2026_TheGoodTakeoff/#63_The_Pope_Says_AI_Wont_Save_You"
mkdir -p "$Z/teile" && cd "$Z/teile"
# master-teile.txt vorher nach "$Z/teile/" legen
while read n u; do case "$u" in *.gz) curl -sL "$u" | gunzip > "p$n";; *) curl -sL -o "p$n" "$u";; esac; done < master-teile.txt
cat p00 p01 p02 p03 p04 p05 p06 p07 p08 p09 p10 p11 p12 p13 p14 p15 p16 p17 p18 p19 > "$Z/f63-master-1080p.mp4"
shasum -a 256 "$Z/f63-master-1080p.mp4"
```
Soll: `a3274228fc7d4264e94fc28ddcfd635d74adcbe8a58039539bc168fa617d4abf`, Größe 1.688.198.535 Bytes.
Nur wenn die Prüfsumme stimmt: Ordner `teile` auf 6A löschen.

## 2. Drive
Die Datei von 6A per Chrome (drive.google.com, Hochladen) in „The Good Takeoff / #63 The Pope Says AI Won't Save You / 1 Film“ laden. Nicht über den Drive-Desktop-Ordner (der legt eine Kopie auf der internen Platte ab).

## 3. YouTube Studio (Video aFcLFCuo4WA, privat, geplant Fr 27.11. 17:00)
1. Monetarisierung an, Anzeigeneignung ehrlich, Mid-Rolls an.
2. Endscreen: „Aus Video importieren“ vom letzten Film; links bestes passendes Video, rechts neuester Upload, Abo-Element.
3. Test & Compare: Thumbnails A/B/C (Drive „#63 …/2 Thumbnails“: f63-a-papst-stopp, f63-b-papst-vs-ai, f63-c-waage).
4. Urheberrechtsprüfung abwarten; bei Anspruch melden (Clip wird durch Zitatkarte ersetzt).
Danach kurz melden, was erledigt ist.
