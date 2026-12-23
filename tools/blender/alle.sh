#!/bin/sh
# Mehrere Wochen nacheinander rendern (je Woche ein eigener Prozess):  sh tools/blender/alle.sh wk_wi01 wk_wi02 …
cd "$(dirname "$0")"
for id in "$@"; do
  /opt/bpyenv/bin/python render_woche.py "$id" --samples 64 2>&1 | grep -E "FERTIG|Error|Traceback|line " >> /tmp/lw/batch.log
done
echo "ENDE $*" >> /tmp/lw/batch.log
