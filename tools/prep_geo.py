"""Build simplified GeoJSON layers for the documentary maps.
Sources: Natural Earth 1:50m (public domain); aourednik/historical-basemaps (GPL-3.0) for 1914/1920.
Schematic polygons (Sykes-Picot zones, Kurdish area) are APPROXIMATIONS drawn from the 1916 map
(The National Archives, MPK 1/426) and standard reference maps; they are labelled as such on screen."""
import json, os, shapefile
from shapely.geometry import shape, mapping, box, Polygon, MultiPolygon, LineString
from shapely.ops import unary_union
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = f"{R}/assets/data"; O = f"{R}/public/geo"; os.makedirs(O, exist_ok=True)
def shp(name):
    r = shapefile.Reader(f"{D}/ne/{name}.shp")
    flds = [f[0] for f in r.fields[1:]]
    return [(dict(zip(flds, rec.record)), shape(rec.shape.__geo_interface__)) for rec in r.shapeRecords() if rec.shape.shapeType != 0]
def rnd(g, nd=3):
    def r(c):
        if isinstance(c[0], (float, int)): return [round(c[0], nd), round(c[1], nd)]
        return [r(x) for x in c]
    m = mapping(g); return {"type": m["type"], "coordinates": r(m["coordinates"])}
def fc(items, path, tol=0.02):
    feats = []
    for props, g in items:
        g = g.simplify(tol, preserve_topology=True)
        if g.is_empty: continue
        feats.append({"type": "Feature", "properties": props, "geometry": rnd(g)})
    json.dump({"type": "FeatureCollection", "features": feats}, open(f"{O}/{path}", "w"), separators=(",", ":"))
    print(path, len(feats), os.path.getsize(f"{O}/{path}")//1024, "KB")
# world land (globe) coarse + region detailed
land = [(p, g) for p, g in shp("ne_50m_land")]
fc([({}, g) for p, g in land], "land_world.json", 0.15)
REG = box(-15, -8, 82, 58)
countries = shp("ne_50m_admin_0_countries")
C = {}
for p, g in countries:
    iso = p["ADM0_A3"]; C[iso] = g
fc([({"iso": iso}, g) for iso, g in C.items()], "countries_world.json", 0.15)
fc([({"iso": iso, "name": next(pp["NAME_PT"] if pp.get("NAME_PT") else pp["NAME"] for pp, gg in countries if pp["ADM0_A3"] == iso)}, g.intersection(REG)) for iso, g in C.items() if g.intersects(REG)], "countries_region.json", 0.01)
rv = [(p, g) for p, g in shp("ne_50m_rivers_lake_centerlines") if p.get("name") in ("Nile", "Tigris", "Euphrates", "Jordan", "Shatt al Arab", "Karun", "Orontes")]
fc([({"name": p["name"]}, g.intersection(REG)) for p, g in rv], "rivers.json", 0.01)
fc([({"name": p.get("name")}, g) for p, g in shp("ne_50m_lakes") if g.intersects(REG)], "lakes.json", 0.01)
landU = unary_union([g for p, g in land if g.intersects(REG)]).intersection(REG)
# historical
def hist(y): return [(f["properties"], shape(f["geometry"]).buffer(0)) for f in json.load(open(f"{D}/world_{y}.geojson"))["features"]]
h14 = hist(1914); h20 = hist(1930)
ott = unary_union([g for p, g in h14 if p.get("NAME") == "Ottoman Empire"]).intersection(landU)
arab = ott.difference(C["TUR"].buffer(0.05))
fc([({"name": "Império Otomano"}, ott)], "ottoman1914.json", 0.02)
fc([({"name": "Províncias árabes"}, arab)], "arab_provinces1914.json", 0.02)
ctx14 = [(p, g) for p, g in h14 if p.get("NAME") in ("Egypt", "Persia", "Arabia (Nejd)", "Kuwait", "British Protectorate", "Qatar", "Anglo-Egyptian Sudan")]
fc([({"name": p["NAME"]}, g.intersection(landU)) for p, g in ctx14], "context1914.json", 0.02)
# Mandates (c. 1923-1932): outlines approximated from present-day Natural Earth borders, which largely
# follow the mandate-era lines. Alexandreta (Hatay) belonged to French-mandate Syria until 1939.
hatay = Polygon([(35.75,35.85),(35.9,36.3),(36.0,36.95),(36.6,36.95),(36.75,36.4),(36.6,36.0),(36.2,35.8)]).intersection(C["TUR"])
golan = Polygon([(35.63,32.68),(35.62,33.0),(35.68,33.26),(35.85,33.34),(35.95,32.95),(35.88,32.68)])  # Golan: French-mandate Syria
pal = unary_union([C[k] for k in ("ISR","PSX","PSE") if k in C]).difference(golan)
mand = [({"name": "Síria", "power": "fr"}, unary_union([C["SYR"], hatay, golan.intersection(C["ISR"])])), ({"name": "Líbano", "power": "fr"}, C["LBN"]),
        ({"name": "Iraque", "power": "gb"}, C["IRQ"]), ({"name": "Palestina", "power": "gb"}, pal),
        ({"name": "Transjordânia", "power": "gb"}, C["JOR"])]
fc(mand, "mandates1920s.json", 0.01)
# internal mandate divisions approximated by modern Lebanon-Syria and Jordan-(Israel/Palestine) lines
def shared(a, b):
    return C[a].buffer(0.03).intersection(C[b].buffer(0.03)).boundary.intersection(C[a].buffer(0.03).intersection(C[b].buffer(0.03)))
lines = []
for a, b, nm in [("LBN", "SYR", "Líbano / Síria"), ("JOR", "ISR", "Transjordânia / Palestina"), ("JOR", "PSX", "Transjordânia / Palestina")]:
    if a in C and b in C:
        ln = C[a].boundary.intersection(C[b].buffer(0.04))
        lines.append(({"name": nm}, ln))
fc(lines, "mandate_dividers.json", 0.01)
# Sykes-Picot 1916 schematic zones (lon, lat) — approximate
SP = {
 "blue":  ("Zona azul — controle direto francês", [(33.9,36.2),(34.3,37.3),(35.4,38.4),(36.6,39.4),(37.5,39.9),(38.9,39.6),(40.2,38.9),(41.0,38.2),(40.4,37.6),(38.6,37.4),(37.4,36.8),(36.7,36.2),(36.5,35.4),(36.4,34.6),(36.1,33.9),(35.6,33.3),(35.15,33.15),(35.0,33.4)]),
 "red":   ("Zona vermelha — controle direto britânico", [(43.4,34.3),(44.6,34.9),(45.6,34.6),(46.2,33.6),(47.4,32.4),(48.0,30.9),(48.6,29.9),(48.0,29.3),(47.0,29.5),(46.3,30.3),(45.0,31.0),(44.0,31.8),(43.3,32.9)]),
 "brown": ("Zona marrom — administração internacional", [(35.1,33.1),(35.6,33.15),(35.65,32.7),(35.55,32.3),(35.5,31.6),(35.4,31.2),(34.9,31.2),(34.25,31.25),(34.5,31.6),(34.8,32.1),(34.95,32.8)]),
 "areaA": ("Área A — influência francesa", [(36.4,34.6),(36.5,35.4),(36.7,36.2),(37.4,36.8),(38.6,37.4),(40.4,37.6),(41.0,38.2),(42.4,37.8),(44.0,37.3),(44.8,36.9),(45.3,36.2),(45.8,35.4),(45.6,34.6),(44.6,34.9),(43.4,34.3),(42.0,34.5),(40.8,34.4),(39.4,33.6),(38.0,32.9),(36.8,32.5),(36.1,32.6),(35.7,32.8),(35.6,33.3),(36.1,33.9)]),
 "areaB": ("Área B — influência britânica", [(35.7,32.8),(36.1,32.6),(36.8,32.5),(38.0,32.9),(39.4,33.6),(40.8,34.4),(42.0,34.5),(43.4,34.3),(43.3,32.9),(44.0,31.8),(45.0,31.0),(46.3,30.3),(47.0,29.5),(45.0,29.1),(42.5,29.6),(40.0,29.6),(37.5,29.7),(35.0,29.5),(34.9,29.5),(34.25,31.25),(34.9,31.2),(35.4,31.2),(35.5,31.6),(35.55,32.3),(35.65,32.7)]),
}
spl = [({"zone": k, "label": v[0]}, Polygon(v[1]).buffer(0).intersection(landU)) for k, v in SP.items()]
fc(spl, "sykes_picot1916.json", 0.005)
# Haifa/Acre British enclave
fc([({"zone": "enclave", "label": "Haifa e Acre (britânico)"}, Polygon([(34.95,32.75),(35.15,32.98),(35.25,32.9),(35.1,32.7)]).intersection(landU))], "sp_enclave.json", 0.002)
# Kurdish-inhabited area — approximate (based on widely published reference maps)
kurd = Polygon([(37.6,36.9),(38.6,37.0),(38.9,37.6),(38.4,38.4),(39.0,39.3),(40.3,39.9),(41.6,40.2),(43.1,39.9),(44.3,39.4),(44.8,38.7),(45.4,38.2),(46.4,37.6),(47.6,36.9),(48.2,35.5),(47.9,34.3),(47.2,33.6),(46.3,33.6),(45.6,34.3),(44.8,34.7),(44.0,35.2),(43.4,35.7),(42.4,36.1),(41.6,36.5),(40.6,36.6),(39.6,36.6),(38.6,36.6)]).intersection(landU)
fc([({"name": "Áreas de população curda (aprox.)"}, kurd)], "kurdish_area.json", 0.01)
