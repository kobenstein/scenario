# Film 110 · Lehren aus dem Bau

- **Nie auf eine Leinwand zeichnen, die niemand zeigt.** Canvas merkt sich jeden Strich, bis das Bild gebraucht wird. Beim Übergang 3.17 → 3.18 lief die alte Szene auf eine 8 × 8 Pixel große Hilfsleinwand weiter, nur um Punkte abzulesen: 2,3 GB mehr je Bild, ein GitHub-Rechner und der eigene brachen ab. Braucht man nur Maße, `null` übergeben und nicht zeichnen.
- **Speicher vor dem Endrender messen, mit `blur: true`.** Standbilder in voller Größe zeigen so etwas nicht, erst mehrere Bilder nacheinander. Bricht ein Teil mit „shutdown signal“ (143) ab, ist es fast immer der Speicher.
- **GitHub legt die Teile auf wechselnde Speicher** (`productionresultssa0` bis `sa19`). Bei #110 war es sa13. `update_environment` mit genau dieser Adresse, einmal erlauben, nach Sekunden geht es.
- **AAC hebt einzelne Spitzen über −1 dBTP.** `audio/mix.py` dreht solche Stellen von selbst zurück, `--encode` macht nur diesen Schritt.
- **Auf high statt max:** erste Noten 7 bis 7,5, nach einer Runde Umbau 8. Fast alle Muss-Punkte lagen in den Übergängen: halb durchsichtige Dinge, Figuren, die in einem Bild die Haltung wechseln, Dinge, die plötzlich vor statt hinter etwas liegen. Im Bogen mit 0,5 s sieht man das nicht, nur Bild für Bild.
- **Untertitel mitdenken:** Drei Bilder hatten Lesbares unter y 885. Prüfen, wenn das Bild gebaut wird, nicht erst im ganzen Film.
- **Code nur mit Write und Edit.** Was per Shell geschrieben wurde, kennt die Modell-Sperre nicht, die Datei muss dann neu geschrieben werden.
- **Protokollseiten überlappen lassen:** `before_id` ist die id des dritten Ereignisses der Seite, nicht `first_id`, sonst bleiben Lücken.
