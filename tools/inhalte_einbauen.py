"""Neue Übungsinhalte (lieschen_neu.json aus dem Tarj-Werkzeug werkzeuge/guthaben/lieschen_inhalte.py) einbauen.

Schreibt app/js/content_mehr.js (hängt die neuen Aufgaben an die Listen in content.js an), trägt die Datei in
index.html und sw.js ein und zählt die Offline-Version hoch. Mehrfach aufrufbar: ersetzt content_mehr.js.
Ausnehmen: --ohne r_x3,ie_x12 (Kennungen aus der Prüfseite docs/neue-inhalte.html).

Aufruf:  python3 tools/inhalte_einbauen.py lieschen_neu.json [--ohne id1,id2]
"""
import argparse
import html
import json
import re
from pathlib import Path

WURZEL = Path(__file__).resolve().parents[1]
APP = WURZEL / "app"
KUERZEL = {"reim": "r", "ieei": "ie", "anlaut": "an", "genau": "g", "rf": "f"}
FELDER = {"reim": ("lvl", "words", "odd", "rime"), "ieei": ("w", "lvl"), "genau": ("lvl", "ok", "no"),
          "rf": ("lvl", "s", "r", "why")}


def mit_kennung(neu: dict) -> dict:
    out = {}
    for form, items in neu.items():
        out[form] = []
        for i, x in enumerate(items, 1):
            if form == "anlaut":
                y = {"w": x["w"], "lvl": x["lvl"]}
                y.update({"s": x["s"]} if x["lvl"] == 3 else {"e": x["e"]})
            else:
                y = {k: x[k] for k in FELDER[form] if k in x}
                if form == "rf" and not y.get("why"):
                    y.pop("why", None)
            y["id"] = f"{KUERZEL[form]}_x{i}"
            out[form].append(y)
    return out


def js(neu: dict) -> str:
    teile = ["/* Lieschen – zusätzliche Inhalte (erzeugt mit tools/inhalte_einbauen.py, nicht von Hand ändern).",
             " * Von Claude geschrieben, von einem zweiten Modell und festen Regeln geprüft, von einem Menschen",
             " * auf der Prüfseite docs/neue-inhalte.html freigegeben. Hängt die Aufgaben an content.js an. */",
             "(function (L) {", "  'use strict';", "  var C = L.content;",
             f"  var mehr = {json.dumps(neu, ensure_ascii=False, indent=1)};",
             "  Object.keys(mehr).forEach(function (k) { C[k] = C[k].concat(mehr[k]); });",
             "})(window.L = window.L || {});", ""]
    return "\n".join(teile)


def pruefseite(neu: dict) -> str:
    zeilen = []
    namen = {"reim": "Hühnerhof: Was reimt sich nicht?", "ieei": "Garten: ie oder ei?",
             "anlaut": "Mühle: B oder P?", "genau": "Werkstätten: Lies genau!", "rf": "Wald: Stimmt das?"}
    for form, items in neu.items():
        zeilen.append(f"<h2>{html.escape(namen[form])} ({len(items)})</h2><ol>")
        for x in items:
            if form == "reim":
                t = " · ".join(f"<b>{html.escape(w)}</b>" if i == x["odd"] else html.escape(w)
                               for i, w in enumerate(x["words"]))
            elif form == "ieei":
                t = html.escape(x["w"].replace("|", ""))
            elif form == "anlaut":
                t = html.escape(x.get("s") or f"{x['e']} {x['w']}")
            elif form == "genau":
                t = f"✔ {html.escape(x['ok'])}<br>✘ " + "<br>✘ ".join(html.escape(n) for n in x["no"])
            else:
                t = f"{'stimmt' if x['r'] else 'Quatsch'}: {html.escape(x['s'])}" + (
                    f" <i>({html.escape(x['why'])})</i>" if x.get("why") else "")
            zeilen.append(f"<li><code>{x['id']}</code> · Stufe {x['lvl']} · {t}</li>")
        zeilen.append("</ol>")
    return ("<!doctype html><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
            "<title>Lieschen: neue Inhalte</title><style>body{font:16px/1.5 system-ui;max-width:44rem;margin:auto;"
            "padding:16px}code{color:#777}li{margin:6px 0}</style><h1>Lieschen: neue Inhalte prüfen</h1>"
            "<p>Bitte durchlesen. Was nicht passt, mit der Kennung (z. B. <code>ie_x12</code>) notieren; es wird mit "
            "<code>--ohne</code> herausgenommen.</p>" + "\n".join(zeilen))


def eintragen():
    idx = APP / "index.html"
    s = idx.read_text(encoding="utf-8")
    if "js/content_mehr.js" not in s:
        s = s.replace('<script src="js/content.js"></script>',
                      '<script src="js/content.js"></script>\n<script src="js/content_mehr.js"></script>')
        idx.write_text(s, encoding="utf-8")
    sw = APP / "sw.js"
    s = sw.read_text(encoding="utf-8")
    if "js/content_mehr.js" not in s:
        s = s.replace("'js/content.js', ", "'js/content.js', 'js/content_mehr.js', ")
    s = re.sub(r"var VERSION = 'lieschen-v(\d+)';", lambda m: f"var VERSION = 'lieschen-v{int(m[1]) + 1}';", s)
    sw.write_text(s, encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("datei", type=Path)
    ap.add_argument("--ohne", default="")
    args = ap.parse_args()
    neu = mit_kennung(json.loads(args.datei.read_text(encoding="utf-8")))
    weg = {k.strip() for k in args.ohne.split(",") if k.strip()}
    neu = {f: [x for x in items if x["id"] not in weg] for f, items in neu.items()}
    (APP / "js" / "content_mehr.js").write_text(js(neu), encoding="utf-8")
    (WURZEL / "docs" / "neue-inhalte.html").write_text(pruefseite(neu), encoding="utf-8")
    eintragen()
    print({f: len(v) for f, v in neu.items()}, "ohne:", sorted(weg))


if __name__ == "__main__":
    main()
