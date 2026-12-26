# #123 Verbrauch (Tokens je Schritt, Sub-Agenten)

Gemessen = Token-Zählung des Sub-Agenten laut Harness. Die Haupt-Sitzung (Koordination, Grundgerüst-Prüfung, Render, Mischung, Upload) ist nicht mitgezählt.
Render, Mix, Untertitel und Upload laufen als Programme auf der CPU und kosten praktisch keine Tokens.
Alle Agenten der Tabelle: claude-opus-5-6, Denkstufe max.

| Schritt | Agent | Modell | Denkstufe | Tokens |
|---|---|---|---|---|
| Grundgerüst neu geschrieben | Bau | claude-opus-5-6 | max | 310.178 |
| Teil 4 und 5 | Bau | claude-opus-5-6 | max | 343.355 |
| Teil 6 und 7 | Bau | claude-opus-5-6 | max | 379.561 |
| Teil 8 | Bau | claude-opus-5-6 | max | 371.909 |
| Teil 9 und 10 | Bau | claude-opus-5-6 | max | 384.951 |
| Teil 9 und 10 | Kritik | claude-opus-5-6 | max | 319.764 |
| Teil 8, 4 und 5 | Kritik | claude-opus-5-6 | max | 382.492 |
| Hook bis Teil 3 | Kritik und Reparatur | claude-opus-5-6 | max | 299.988 |
| Teil 6 und 7 | Kritik und Reparatur | claude-opus-5-6 | max | 115.279 |
| Teil 4 und 5 | Mängel beheben | claude-opus-5-6 | max | 253.989 |
| Teil 8, 9 und 10 | Mängel beheben | claude-opus-5-6 | max | 312.210 |
| 114 Geräusche per Code | Ton | claude-opus-5-6 | max | 311.372 |
| Hook bis Teil 5 | Nachprüfung und Reparatur | claude-opus-5-6 | max | 169.926 |
| Teil 6 bis 10 | Nachprüfung und Reparatur | claude-opus-5-6 | max | 299.302 |
| Teil 1 und 3, frischer Blick | Kritik | claude-opus-5-6 | max | 367.999 |
| Beschreibung, Kapitel, Tags, Faktenstand vom Upload-Tag | Text | claude-opus-5-6 | max | 380.658 |
| Sitzungsprotokoll für den Modell-Nachweis holen (drei Agenten) | Technik | claude-opus-5-6 | max | 954.494 |
| Zuschauer-Kritik am fertigen Sprechtext (Wiederholung, lief am 23.12. auf Fable 5.2) | Kritik | claude-opus-5-6 | max | 337.295 |
| Nachprüfung Text, Untertitel, Beschreibung (Wiederholung) | Prüfung | claude-opus-5-6 | max | 275.820 |

**Summe gemessen: 6,57 Mio.** Nicht enthalten: die Rohfassung vom 23. und 24.12. (Hook bis Teil 7, erster Bau) und die Reparatur von Teil 1 bis 3 am 24.12., deren Zählung mit dem Nutzungslimit verloren ging. Das Skript hat vorher rund 2,6 Mio gekostet.
Geld: rund 3 $ bei fal für Musik, keine Mirelo-Geräusche.

Hebel für die nächsten Filme:
- Kritik und Reparatur in einem Auftrag kosten halb so viel wie zwei getrennte Agenten (Teil 6 und 7: 115.279).
- Untertitel gleich beim Bau ins Bild legen. Ihre Lesbarkeit auf hellem Grund hat hier eine eigene Runde gekostet.
- Korngröße der gespeicherten Zeichnungen von Anfang an in einer Tabelle festhalten, sonst sehen Teilstücke von mehreren Rechnern verschieden aus.
- Das Sitzungsprotokoll für die Modell-Sperre gleich nach jedem Bautag holen. Am Schluss waren es 534 Seiten und fast eine Million Tokens.
