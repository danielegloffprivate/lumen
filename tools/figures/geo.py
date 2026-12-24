"""Real map outlines as figure items. Data (not in the repo): npm pack world-atlas@2 (Natural Earth, public domain) and
npm pack swiss-maps (Swiss Federal Statistical Office); set GEO to the folder that holds the unpacked packages.

    from geo import Map
    m = Map(lon0, lon1, lat0, lat1)          # the region; m.view is the figure's "view" (10 units wide)
    items = m.land() + m.countries('Italy','Austria', c='b', label=False) + [dict(k='dot', at=m.xy(8.54, 47.37), label='Zürich')]
    m.borders()                              # all modern borders, thin (only when the topic is the present!)
    m.cantons() / m.cantons('ZH','BE',c='a') / m.lakes()   # Switzerland: Map(5.9, 10.6, 45.75, 47.85)
"""
import json, math, os, sys
from functools import lru_cache
from shapely.geometry import shape, box, Polygon, MultiPolygon, LineString, MultiLineString
from shapely.ops import unary_union
from shapely.affinity import translate
GEO = os.environ.get('GEO') or sys.exit('Set GEO to the folder with the map files, e.g. GEO=~/geo python3 …')

@lru_cache(None)
def topo(path): return json.load(open(f'{GEO}/{path}'))
def arcs(t):
    if '_arcs' not in t:
        out = []; tr = t.get('transform')
        for a in t['arcs']:
            x = y = 0; L = []
            for p in a:
                if tr: x += p[0]; y += p[1]; L.append((x*tr['scale'][0]+tr['translate'][0], y*tr['scale'][1]+tr['translate'][1]))
                else: L.append((p[0], p[1]))
            out.append(L)
        t['_arcs'] = out
    return t['_arcs']
def ring(t, ids):
    A = arcs(t); L = []
    for i in ids:
        a = A[i] if i >= 0 else A[~i][::-1]
        L += a[1:] if L else a
    return L
def geom(t, g):
    P = {'Polygon': [g.get('arcs')], 'MultiPolygon': g.get('arcs')}.get(g['type'], [])
    out = []
    for p in P:
        r = [ring(t, p[0])[0]]
        for q in ring(t, p[0])[1:]:                                  # follow the outline across the date line
            x = q[0]
            while x - r[-1][0] > 180: x -= 360
            while x - r[-1][0] < -180: x += 360
            r.append((x, q[1]))
        if len(r) < 4: continue
        if abs(r[0][0]-r[-1][0]) > 180: r += [(r[-1][0], -90), (r[0][0], -90)]   # Antarctica runs all the way round
        s = Polygon(r, [ring(t, h) for h in p[1:]]).buffer(0)
        out += [s] + [translate(s, d) for d in (-360, 360) if s.bounds and (s.bounds[2] > 180.01 and d < 0 or s.bounds[0] < -180.01 and d > 0)]
    return unary_union(out) if out else Polygon()

class Map:
    def __init__(self, lon0, lon1, lat0, lat1, width=10, detail=None):
        self.b = box(lon0, lat0, lon1, lat1); self.lon0, self.lat0 = lon0, lat0
        self.kx = width/(lon1-lon0); self.ky = self.kx/math.cos(math.radians((lat0+lat1)/2))
        self.view = [0, width, 0, round((lat1-lat0)*self.ky, 3)]   # must stay below about 12 high (420 px)
        span = lon1-lon0; self.res = '110m' if span > 100 else '50m' if span > 12 else '10m'
        self.tol = detail or 0.045/self.kx                         # smaller = finer outline
    def xy(self, lon, lat): return [round((lon-self.lon0)*self.kx, 2), round((lat-self.lat0)*self.ky, 2)]
    def _items(self, g, kind='poly', minarea=0.012, **k):
        g = g.intersection(self.b).simplify(self.tol)
        out = []
        for p in getattr(g, 'geoms', [g]):
            if p.is_empty: continue
            if kind == 'poly' and p.geom_type == 'Polygon':
                if p.area*self.kx*self.ky < minarea: continue
                out.append(dict(k='poly', pts=[self.xy(*q) for q in p.exterior.coords[:-1]], **k))
            elif kind == 'line' and p.geom_type == 'LineString': out.append(dict(k='line', pts=[self.xy(*q) for q in p.coords], **k))
        return out
    def land(self, c='m', w=1, **k):
        t = topo(f'x-world-atlas-2.0.2/package/land-{self.res}.json')
        return self._items(unary_union([geom(t, g).intersection(self.b) for g in t['objects']['land'].get('geometries', [t['objects']['land']])]), c=c, w=w, **k)
    def _all(self):
        t = topo(f'x-world-atlas-2.0.2/package/countries-{self.res}.json')
        return t, t['objects']['countries']['geometries']
    def names(self): return sorted(g['properties']['name'] for g in self._all()[1] if geom(self._all()[0], g).intersects(self.b))
    def countries(self, *names, c='b', w=1, merge=False, **k):     # English names, see m.names(); merge=True: one shape without inner borders
        t, G = self._all(); by = {g['properties']['name']: g for g in G}
        miss = [n for n in names if n not in by]
        if miss: raise KeyError(f'{miss}; here: {self.names()}')
        S = [geom(t, by[n]) for n in names]
        return sum((self._items(s, c=c, w=w, **k) for s in ([unary_union(S)] if merge else S)), [])
    def borders(self, c='m', w=0.8, **k):
        t, G = self._all(); L = []
        n = {}
        for g in G:
            for p in ([g.get('arcs')] if g['type'] == 'Polygon' else g.get('arcs') or []):
                for r in p:
                    for a in r: n.setdefault(a if a >= 0 else ~a, set()).add(g['properties']['name'])
        for a, s in n.items():
            if len(s) > 1: L.append(LineString(arcs(t)[a]))
        L = [l.intersection(self.b) for l in L if l.intersects(self.b)]
        return sum((self._items(l, 'line', c=c, w=w, **k) for l in L), [])
    _ch = 'x-swiss-maps-4.7.0/package/2023/ch-combined.json'
    def swiss(self, c='m', w=1.2, **k): t = topo(self._ch); return self._items(unary_union([geom(t, g) for g in t['objects']['country']['geometries']]), c=c, w=w, **k)
    def cantons(self, *ids, c='m', w=0.8, **k):                      # BFS numbers or codes
        t = topo(self._ch); C = 'ZH BE LU UR SZ OW NW GL ZG FR SO BS BL SH AR AI SG GR AG TG TI VD VS NE GE JU'.split()
        want = {C.index(i)+1 if isinstance(i, str) else i for i in ids} or set(range(1, 27))
        return sum((self._items(geom(t, g), c=c, w=w, **k) for g in t['objects']['cantons']['geometries'] if int(g['id']) in want), [])
    def lakes(self, c='b', w=0.8, **k): t = topo(self._ch); return sum((self._items(geom(t, g), minarea=0.02, c=c, w=w, solid=True, **k) for g in t['objects']['lakes']['geometries']), [])
