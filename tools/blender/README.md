# Lieschen – Bilderwerkstatt (Blender)

Hier entstehen die gerenderten Bilder der Wochenblätter: jede Woche ein kleiner **Jahreszeitentisch**
(Seidentücher als Hügel, Filzwiesen, Holzfiguren, Bienenwachskerzen), von schräg oben gesehen.

Werkzeug: Blender als Python-Modul, `/opt/bpyenv/bin/python` (bpy 5.0, numpy, Pillow). Gerendert wird mit
Cycles auf der CPU und OpenImageDenoise; EEVEE geht hier nicht. Alles ist prozedural, es gibt keine fremden Assets.

## Schnell

```sh
# ein Wochenblatt (Karte 1000×1500 + vier Ortsbilder 480×320 + Punkte), etwa 3–4 Minuten auf 4 Kernen
/opt/bpyenv/bin/python tools/blender/render_woche.py wk_wi04
# mehrere nacheinander (je Woche ein eigener Prozess, Protokoll in /tmp/lw/batch.log)
sh tools/blender/alle.sh wk_fr01 wk_fr02 wk_fr03
# danach immer: app/js/art_wochen.js neu schreiben (registriert nur Blätter, deren Bilder da sind)
/opt/bpyenv/bin/python tools/blender/mach_art_js.py
# Titelbilder (img/zeit), Perlen und Texturen (img/ui)
/opt/bpyenv/bin/python tools/blender/render_extras.py            # alles;  oder: titel winter | perlen | texturen
# Kontaktbogen einer Jahreszeit für die Eltern
/opt/bpyenv/bin/python tools/blender/kontaktbogen.py winter
```

Nützlich beim Ändern:

- `render_woche.py wk_wi04 --probe` – halbe Größe, wenige Strahlen, nur die Karte nach `/tmp/lw/wk_wi04_probe.png` (30 s).
- `render_woche.py --bau wk_wi01 wk_wi02 …` – nur bauen, nichts rendern (findet Tippfehler in den Szenen, 2 s je Woche).
- `pruefe.py` – prüft alle Wochenbeschreibungen (Bausteine, Parameternamen, Abstände der Orte).
- `muster.py` – Musterbogen aller Bausteine nach `/tmp/lw/muster_<n>.png`.
- `--nur-karte`, `--nur-orte`, `--samples N` (Standard 110, im Stapel 64 – reicht mit Entrauscher).

## Dateien

| Datei | Inhalt |
|---|---|
| `wochen/winter.py`, `fruehling.py`, `sommer.py`, `herbst.py` | **Szenenbeschreibung je Woche** (Python-Daten), `wochen/titel.py` die vier Titelbilder |
| `lw/szene.py` | baut aus einer Beschreibung die Szene (Lagen der vier Orte, Streuung je Jahreszeit, Punkte und Weg) |
| `lw/buehne.py` | der Tisch: Bodentuch, Hügel, Hintergrundtuch, Filzflecken, Weg, Bach, Licht, Kamera, Rendern, Ortskamera |
| `lw/teile.py` | rund 120 Bausteine (Häuser, Stall, Bäume, Figuren, Kerzen, Laternen, Felder, Geräte, Blumen …) |
| `lw/tiere.py` | Holztiere als flache Silhouetten; `python -m lw.tiere` (aus `tools/blender`) malt eine Übersicht |
| `lw/material.py` | Seide, Filz, Wolle, Holz (lasiert), Wachs, Goldpapier, Eis, Wasser, Stein, Kristall, Laternenpapier |
| `lw/basis.py` | Netze, Drechselkörper, Klötze, Silhouetten-Platten, Rauschen |
| `lw/nach.py` | Nachbearbeitung (weiches Leuchten, Papierkorn, Ränder in Papierton) und WebP mit Größengrenze |
| `punkte/<blatt>.json` | Ergebnis je Blatt: Ortspunkte und Weg im Kartenraum 1000×1500 (Quelle für `art_wochen.js`) |
| `orte_vorschlag.md` | welche vier Orte je Woche im Bild stehen (zum Abgleich mit den Inhalten) |

## Eine Woche beschreiben

```python
W['wk_wi04'] = dict(
    thema='Weihnacht im Stall', zeit='winter', himmel='nacht',   # himmel: tag | abend | nacht
    seed=404, lage='A',                                          # Lage A–F oder punkte=[(x, y) × 4] im Kartenraum
    orte=[                                                       # vier Orte in der Reihenfolge a, b, c, d (unten → oben)
        dict(name='Der Stall', radius=1.9, hoch=0.8, filz='#c9b48a', teile=[
            ('stall', 0, 0.2, {}),                               # (baustein, dx, dy, {optionen}) – dx rechts, dy hinten
            ('tier', -1.2, -0.9, {'name': 'ochs', 's': 0.85, 'rot': 0.5}),   # s Größe, rot Drehung, dz Höhe
        ]), …],
    deko=[('kerze', 520, 1130, {'h': 0.55})],                    # Boden-Deko an einem Bildpunkt der Karte
    himmel_deko=[('stern', 300, 120, {'r': 0.5, 'zacken': 8})],  # hängt vor dem Hintergrundtuch (oberste 12 %)
    flecken=[('eis', 760, 990, 1.25, 0.8, None)],                # filz | seide | wasser | eis | wolle
    bach=[[(1010, 760), (560, 900), (-20, 1080)]],               # Bach als Punktliste im Kartenraum
    streu=[('tanne', 5, {'schnee': True, 'r': 0.55})],           # zusätzlich frei verteilt; ohne_streu=True lässt die übliche Streuung weg
)
```

Regeln, die sich bewährt haben:

- Der **Ortspunkt** (Pin) liegt genau auf dem gewünschten Bildpunkt; Pins brauchen Abstand ≥ 260 in x oder ≥ 300 in y
  (prüft `pruefe.py`). x zwischen 140 und 860, y zwischen 150 und 1330.
- Ort a liegt vorn: dort höchstens ±1,4 breit bauen, sonst schneidet der Bildrand.
- Teiche und Eis: `filz=None` und `weg_vor=-0.9` (der Weg endet am hinteren Ufer).
- Farben: Namen aus `material.FARBE` (Krapp, Waid, Reseda, Ocker …) oder `'#rrggbb'`. Unbekannte Namen melden einen Fehler.
- Lichter (Kerze, Feuer, Laterne) melden sich selbst an; in Nachtbildern nicht mehr als etwa 15 Lichtquellen.
- Bäume werden nie vor eine Landmarke gestreut; eigene Deko bitte neben die Orte setzen.

## Ausgaben und Größen

- `app/img/wochen/<blatt>.webp` 1000×1500, ≤ 200 KB (Qualität wird nötigenfalls gesenkt)
- `app/img/wochen/<ort>.webp` 480×320, ≤ 40 KB (zweite Kamera nah an der Landmarke)
- `app/img/zeit/<jahreszeit>.webp` 1200×800, `app/img/ui/perle_<jahreszeit>.webp` 96×96 mit Transparenz,
  `app/img/ui/papier.webp`, `filz.webp`, `holz.webp` 512×512 nahtlos
- `app/js/art_wochen.js` wird erzeugt, nicht von Hand geändert.
