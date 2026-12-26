# Wer baut gerade welchen Film

Je Film im Bau eine Datei `<Nr>.json`. Gültig ist nur der Stand auf main. So bauen nie beide Konten am selben Film.

| Feld | Bedeutung |
|---|---|
| `konto` | `A` oder `B`. Nur dieses Konto ändert etwas am Film |
| `stand` | `baut`, `wartet` oder `frei` (darf vom anderen Konto übernommen werden) |
| `branch` | Branch mit dem neuesten Stand |
| `seit` | Datum der letzten Änderung hier |
| `hinweis` | was das andere Konto wissen muss |

**Film nehmen:** main holen. Fehlt die Datei oder steht sie auf `frei`, das eigene Konto eintragen, Pull Request, mergen. Danach main noch einmal holen und nachsehen, ob wirklich das eigene Konto drinsteht. Meldet der Pull Request einen Konflikt, war das andere Konto schneller: nicht auflösen, Film liegen lassen.

**Film abgeben:** alles hochladen, `STAND.md` nachziehen, Modell-Sperre laufen lassen und `modell-nachweis.json` einchecken (das andere Konto kann das Sitzungsprotokoll nicht lesen, ohne Nachweis gilt der fertige Bildcode dort als gesperrt), dann `stand` auf `frei`.

**Übernehmen:** Den Branch des anderen Kontos nie verändern. Eigenen Branch nehmen und den anderen hineinholen: `git fetch origin <branch> && git merge FETCH_HEAD`.

**Steht der Film auf `baut` oder `wartet` beim anderen Konto,** entscheidet Jakob über den Wechsel. Nach dem Release wird die Datei gelöscht.
