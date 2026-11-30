# #77 am iMac: Master sichern + Studio-Schritte

Regel: alles NUR auf der Festplatte „Jakob - 6A“. Nichts auf die interne Platte (auch nicht ~/Downloads oder /tmp).
Niemals Schlüsselbund, Browser-Cookies oder Passwörter lesen; wenn Chrome (Claude-in-Chrome-Erweiterung) nicht verbunden ist, Schritt 1 trotzdem machen, dann melden.

## 1. Master zusammensetzen (Terminal)
Teile-Liste: master-teile.txt (19 Zeilen „NN URL“, Teil 00 ist .gz).
Z="/Volumes/Jakob - 6A/2026_TheGoodTakeoff/#77_AGI_The_Final_Human_Invention"
mkdir -p "$Z/teile" && cd "$Z/teile"
while read n u; do case "$u" in *.gz) curl -sL "$u" | gunzip > "p$n";; *) curl -sL -o "p$n" "$u";; esac; done < master-teile.txt
cat p00 p01 p02 p03 p04 p05 p06 p07 p08 p09 p10 p11 p12 p13 p14 p15 p16 p17 p18 > "$Z/AGI The Final Human Invention V1.mp4"
shasum -a 256 "$Z/AGI The Final Human Invention V1.mp4"
Soll: b42ed5d7ead43f1625aba905797078612404809277140b73fe1b9e5a227e155e, Größe 1.608.712.451 Bytes.
Nur wenn die Prüfsumme stimmt: Ordner `teile` auf 6A löschen.

## 2. Drive
Die Datei von 6A per Chrome (drive.google.com, Hochladen) in „The Good Takeoff / #77 AGI: The Final Human Invention / 1 Film“. Nicht über den Drive-Desktop-Ordner.

## 3. YouTube Studio (Video 9nPYHmqpFk8, privat, geplant Di 1.12. 17:00)
1. Monetarisierung an, Anzeigeneignung ehrlich, Mid-Rolls an.
2. Endscreen: „Aus Video importieren“ vom letzten Film; links bestes passendes Video, rechts neuester Upload, Abo-Element.
3. Test & Compare: Thumbnails A/B/C (Drive „#77 …/2 Thumbnails“: f77-a-chip, f77-b-museum, f77-c-kopf; 1280er-Fassungen).
4. Urheberrechtsprüfung abwarten; bei Anspruch melden.
Danach kurz melden, was erledigt ist.
