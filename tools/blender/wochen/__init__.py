"""Die 52 Wochenblätter: WOCHEN[blattid] = Szenenbeschreibung (siehe lw/szene.py)."""
WOCHEN = {}
from . import winter
WOCHEN.update(winter.W)
for _n in ('fruehling', 'sommer', 'herbst'):
    try:
        _m = __import__('wochen.' + _n, fromlist=['W'])
        WOCHEN.update(_m.W)
    except ImportError:
        pass
