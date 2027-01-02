#!/usr/bin/env python3
"""Titel und Beschreibung auf Deutsch und Spanisch aus der englischen Beschreibung: Text von hier, Adressen von dort.   sprachen.py  ->  beschreibung-de.txt, beschreibung-es.txt"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
EN = (HERE / 'beschreibung.txt').read_text(encoding='utf-8')
LINK = {k: re.search(rf'{re.escape(k)}[^\n]*?(https?://\S+)', EN)[1] for k in re.findall(r'^• (.+?)(?:, (?:Nov|Dec) \d+)?: https', EN, re.M)}
TIMES = re.findall(r'^(\d+:\d\d) ', EN, re.M)

TEXT = {
    'de': {
        'titel': 'Humanoide Roboter kommen 2027 zu dir nach Hause',
        'kopf': '''Humanoide Roboter putzen inzwischen echte Wohnungen, und 2027 könnte einer bei dir klingeln. Aber in dem Roboter, der dein Bad schrubbt, steckt vielleicht ein Mensch: jemand, den du nie siehst, der seine Hände führt und dein ungemachtes Bett sieht. Wen lässt du da also wirklich rein?

✨ 🤝 Du willst einen Film sponsern? So geht's: https://passionfroot.me/the-good-takeoff

✨ 🎬 Du willst lernen, wie diese Filme entstehen? Bald teile ich, was ich weiß: https://aistronauts.at/film-course

In diesem Film siehst du, was Haushaltsroboter 2027 wirklich bringen, vom Saugroboter mit Arm bis zu Neo, einem humanoiden Roboter für 20.000 Dollar. Du triffst die Menschen, die sie steuern, und die, die ihnen alles beibringen. Du erfährst, was dein Zuhause mit dem Roboter verlässt und warum manche Familien froh sind, aufgemacht zu haben. Und du bekommst eine Frage für jeden Roboter, der bei dir klingelt.

Jede Animation ist eigens für diesen Film im Code entstanden: keine Stockvideos, keine KI-Bilder, keine KI-Videos. Clips mit dem Hinweis ORIGINAL FOOTAGE sind echte Aufnahmen, Quellen unten. Alle deutschen Stimmen sind synthetisch, auch in den Interviews. Fehler entdeckt? Schreib es in die Kommentare.''',
        'kapitel': ('KAPITEL', ['Ein humanoider Roboter in deinem Bad', 'Wer steuert deinen Haushaltsroboter?', 'Menschen, versteckt hinter Robotern, seit 1959', 'Wer Robotern die Hausarbeit beibringt', 'Haushaltsroboter 2027: LG, Neo und ein Putztrupp',
                                'Was mit den Bildern aus deinem Zuhause passiert', 'Ein Saugroboter-Hack und ein Roboter, der fällt', 'Ein Pflegeroboter, der Menschen rauslässt', 'Woanders sein, im Körper eines Roboters', 'Ist da jemand drin?', 'Die eine Frage an jeden Roboter', 'Wem würdest du die Tür öffnen?']),
        'quellen': ('QUELLEN (2026, wenn nichts anderes dabeisteht)', ['Die Putzroboter', 'Versteckte Hände', 'Haushaltsroboter 2027', 'Sicherheit', 'Die Menschen darin'],
                    ['Der Aussetzer und die Klobürste', 'Fahrer, Helfer, Socken', '„Ein Mensch steuert ihn“', '„Auch verkaufen oder lizenzieren“', 'Pläne für 2027', 'Moskau, 1959', 'Wäsche in 20 Haushalten', 'Die Wohnung in Indien', 'Die Mangos', 'Das Streichholz',
                     'Die Beine von LG', 'Der Sauger mit Arm', 'Neos erste Auslieferungen, 29. Dezember', 'Die Hand aus China', '7.000 Sauger', 'Henry Evans über laufende Roboter', 'Brenda und Brian Marquis', 'Georgena Moran', 'Aya Kaji', 'Augen, die leuchten', 'Henry und Jane Evans']),
        'clips': ('ORIGINALAUFNAHMEN', ['Joanna Stern und „Turing“, The Wall Street Journal, 2025', 'Jesse Orrall, CNET', 'Eine Arbeiterin in Chennai, AFP', 'Brian Marquis, AP Archive', 'Georgena Moran, Hello Robot', 'Chifuyu, DamiLee, 2025', 'Henry Evans, Hello Robot, 2023'], 'Musik entfernt'),
        'fuss': '''GUT ZU WISSEN (2. Januar 2027)
• Der Aussetzer ist echt. Das Bett, die Tabletten und die Tochter sind eine erfundene Szene.
• Turing steuerte Neo 2025. Laut Hersteller arbeitet Neo heute ohne Menschen am Steuer, eine Erfolgsquote nennt er nicht.
• Eine Minute in acht Stunden, 25 Besuche pro Woche, 13.000 Bestellungen: Angaben der Firmen.
• Moskau, 1959: die Erinnerung eines einzigen Designers.

Hinweis: Claude, eine KI von Anthropic, hat bei Recherche, Text und Übersetzung geholfen.'''},
    'es': {
        'titel': 'Los robots humanoides llegan a tu casa en 2027',
        'kopf': '''Los robots humanoides ya empezaron a limpiar casas, y en 2027 uno podría tocar tu timbre. Pero dentro del robot que friega tu baño quizá haya una persona: alguien a quien nunca verás, que mueve sus manos y ve tu cama sin tender. Entonces, ¿a quién dejas entrar en realidad?

✨ 🤝 ¿Quieres patrocinar una película? Más información: https://passionfroot.me/the-good-takeoff

✨ 🎬 ¿Quieres aprender cómo se hacen estas películas? Pronto compartiré lo que sé: https://aistronauts.at/film-course

En esta película ves qué traen de verdad los robots domésticos en 2027, desde una aspiradora con brazo hasta Neo, un humanoide de 20 mil dólares. Conoces a quienes los manejan y a quienes les enseñan. Descubres qué sale de tu casa con el robot y por qué algunas familias se alegran de haber abierto. Y te llevas una pregunta para cualquier robot que toque tu timbre.

Cada animación se creó con código para esta película: sin videos de archivo, sin imágenes ni videos de IA. Los clips marcados como ORIGINAL FOOTAGE son grabaciones reales, fuentes abajo. Todas las voces en español son sintéticas, también en las entrevistas. ¿Viste un error? Cuéntalo en los comentarios.''',
        'kapitel': ('CAPÍTULOS', ['Un robot humanoide en tu baño', '¿Quién maneja tu robot doméstico?', 'Personas escondidas detrás de robots, desde 1959', 'Quién enseña las tareas de la casa a los robots', 'Robots domésticos en 2027: LG, Neo y limpieza en equipo',
                                  'Qué pasa con las imágenes de tu casa', 'Una aspiradora hackeada y un robot que se cae', 'Un robot cuidador que deja salir a la gente', 'Estar en otra parte, en cuerpo de robot', '¿Hay alguien ahí adentro?', 'La única pregunta para cualquier robot', '¿A quién le abrirías la puerta?']),
        'quellen': ('FUENTES (2026, salvo otra indicación)', ['Los robots de limpieza', 'Manos ocultas', 'Robots domésticos en 2027', 'Seguridad', 'Las personas de adentro'],
                    ['El robot congelado y el cepillo del inodoro', 'Chofer, ayudante, calcetines', '«Una persona lo está controlando»', '«También puede venderlos o licenciarlos»', 'Planes para 2027', 'Moscú, 1959', 'Ropa doblada en 20 casas', 'El apartamento en la India', 'Los mangos', 'El fósforo',
                     'Las piernas de LG', 'La aspiradora con brazo', 'Primeras entregas de Neo, 29 de diciembre', 'La mano de China', '7 mil aspiradoras', 'Henry Evans sobre robots que caminan', 'Brenda y Brian Marquis', 'Georgena Moran', 'Aya Kaji', 'Ojos que se encienden', 'Henry y Jane Evans']),
        'clips': ('GRABACIONES ORIGINALES', ['Joanna Stern y «Turing», The Wall Street Journal, 2025', 'Jesse Orrall, CNET', 'Una trabajadora en Chennai, AFP', 'Brian Marquis, AP Archive', 'Georgena Moran, Hello Robot', 'Chifuyu, DamiLee, 2025', 'Henry Evans, Hello Robot, 2023'], 'sin música'),
        'fuss': '''BUENO SABERLO (2 enero 2027)
• El robot congelado es real. La cama, las pastillas y la hija son una escena inventada.
• Turing manejó a Neo en 2025. Según el fabricante, hoy funciona sin operadores, pero no da una tasa de éxito.
• Un minuto de cada ocho horas, 25 visitas por semana, 13 mil pedidos: cifras de las empresas.
• Moscú, 1959: el recuerdo de un solo diseñador.

Aviso: Claude, una IA de Anthropic, ayudó con la investigación, el texto y la traducción.'''}}

links = [u for u in re.findall(r'^• .*?(https?://\S+)', EN.split('ORIGINAL FOOTAGE\n')[0].split('SOURCES')[1], re.M)]
films = re.findall(r'^• .*?(https?://\S+?)( \(music removed\))?$', EN.split('ORIGINAL FOOTAGE\n')[1].split('GOOD TO KNOW')[0], re.M)
groups = [block.count('\n• ') for block in EN.split('SOURCES')[1].split('ORIGINAL FOOTAGE\n')[0].split('\n\n')[1:] if block.strip()]
for lang, t in TEXT.items():
    title, names = t['kapitel']
    assert len(names) == len(TIMES) and len(t['quellen'][2]) == len(links) == sum(groups) and len(t['clips'][1]) == len(films), (lang, len(names), len(TIMES), len(t['quellen'][2]), len(links), groups, len(films))
    out, k = [t['kopf'], title + '\n' + '\n'.join(f'{a} {b}' for a, b in zip(TIMES, names)), t['quellen'][0]], 0
    for head, n in zip(t['quellen'][1], groups):
        out.append(head + '\n' + '\n'.join(f'• {a}: {b}' for a, b in zip(t['quellen'][2][k:k + n], links[k:k + n])))
        k += n
    out.append(t['clips'][0] + '\n' + '\n'.join(f'• {a}: {b}' + (f" ({t['clips'][2]})" if gone else '') for a, (b, gone) in zip(t['clips'][1], films)))
    text = '\n\n'.join(out + [t['fuss']]) + '\n'
    (HERE / f'beschreibung-{lang}.txt').write_text(text, encoding='utf-8')
    assert len(text.encode()) <= 5000 and len(t['titel']) <= 100, (lang, len(text.encode()), 'Bytes, YouTube nimmt höchstens 5000')
    print(lang, len(text), 'Zeichen,', len(text.encode()), 'Bytes, Titel', len(t['titel']), t['titel'], '| Adressen', len(re.findall('https?://', text)), 'von', len(re.findall('https?://', EN)))
