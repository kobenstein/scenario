#!/usr/bin/env bash
# The checklist for Lino. Notes where one part stands and prints the whole list:  bash tools/liste.sh s2a "10 von 30 Bildern stehen"
# "fertig" as the note ticks the part off. The states are kept in /tmp/f110/liste/, one file per step.
set -euo pipefail
mkdir -p /tmp/f110/liste; cd /tmp/f110/liste
[ $# -ge 2 ] && printf '%s' "$2" > "$1"
line() { # key, words
  local state; state=$(cat "$1" 2>/dev/null || true)
  case $state in '') echo "○ $2" ;; fertig*) echo "✓ $2${state#fertig}" ;; *) echo "✱ $2: $state" ;; esac
}
echo 'Film #110 fertig bauen'; echo
echo '✓ Regeln und Skills für #110 angepasst, #110 auf Konto B eingetragen'
line s2a 'Teststation auf High bauen (Platz 20 bis 16)'
line s2a-kritik 'Teststation benoten lassen, Schwelle 8'
line hook 'Hook fertig bauen'
line s3 'Platz 10 bis 4 fertig bauen'
line hook-kritik 'Hook und Platz 10 bis 4 benoten'
line s1a 'Platz 29 bis 25 bauen und benoten'
line s1b 'Platz 24 bis 21 bauen und benoten'
line s2b 'Platz 15 bis 13 bauen und benoten'
line s2c 'Platz 12 und 11 bauen und benoten'
line s4a 'Platz 3 und 2 bauen und benoten'
line s4b 'Platz 1 bauen und benoten'
line s5 'Schluss bauen und benoten'
line fakten 'Fakten vor dem Upload neu prüfen'
line ton 'Geräusche, Mischung und Endrender'
line paket 'Beschreibung, Tags und Upload-Termin vorbereiten'
line ende 'Film prüfen und Lino zur Freigabe zeigen'
