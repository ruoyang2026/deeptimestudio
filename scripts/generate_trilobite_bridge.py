#!/usr/bin/env python3
"""Generate trilobite taxonomy staircase + evolution bridge data.

Rules (user-approved 2026-12-17, demo v6):
- Taxonomy tree: Gon/Jell & Adrain public classification (data/taxonomy/trilobite-tree.json).
- Bridge representatives: same family only; superfamily fallback only when the
  family has no usable epoch spread in the archive (title then names the
  superfamily). Never pad with other families/orders.
- Epoch-precise ages only as representatives: "(?)" or period-only ages excluded.
- Max 4 cards including the species itself; labels Even before/Before/After/
  Even after placed dynamically by position.
- Fallback (user 2026-12-17): matched pages still without a bridge (no epoch
  spread) show Earliest / This species / Latest from the same family
  (superfamily only when the family has <2 other taxa), even if all share
  one epoch. Uncertain ages keep their recorded label, never invented.
- Tree wins over site classification where they disagree (51 known cases).
"""
import json, re, collections, os

ROOT = os.path.join(os.path.dirname(__file__), "..")
tree = json.load(open(os.path.join(ROOT, "data/taxonomy/trilobite-tree.json")))["taxa"]
site = json.load(open(os.path.join(ROOT, "data/trilobites/species.json")))["species"]

by_rank = collections.defaultdict(dict)
for t in tree:
    by_rank[t["rank"]].setdefault(t["name"].lower(), t)

def chain(genus):
    g = by_rank["genus"].get(genus.lower())
    if not g:
        return None
    node, path, seen = g, {"genus": g["name"]}, set()
    while node and node.get("parent") and node["parent"].lower() not in seen:
        seen.add(node["parent"].lower())
        nxt = None
        for r in ("family", "superfamily", "suborder", "order"):
            if node["parent"].lower() in by_rank[r]:
                nxt = by_rank[r][node["parent"].lower()]
                path[r] = nxt["name"]
                break
        if not nxt:
            break
        node = nxt
    return path

EPOCHS = [
    "Early Cambrian", "Middle Cambrian", "Late Cambrian",
    "Early Ordovician", "Middle Ordovician", "Late Ordovician",
    "Early Silurian", "Middle Silurian", "Late Silurian",
    "Early Devonian", "Middle Devonian", "Late Devonian",
    "Carboniferous", "Permian",
]
KEYWORDS = {
    "Early Cambrian": ["early cambrian", "∈1", "series 2", "stage 3", "stage 4", "terreneuvian", "fortunian"],
    "Middle Cambrian": ["middle cambrian", "∈2", "miaolingian", "wuliuan", "drumian", "guzhangian", "xuzhuang"],
    "Late Cambrian": ["late cambrian", "∈3", "furongian", "paibian", "jiangshanian", "stage 10"],
    "Early Ordovician": ["early ordovician", "(o1)", "tremadocian", "floian"],
    "Middle Ordovician": ["middle ordovician", "(o2)", "dapingian", "darriwilian"],
    "Late Ordovician": ["late ordovician", "(o3)", "sandbian", "katian", "hirnantian"],
    "Early Silurian": ["early silurian", "(s1)", "llandovery", "rhuddanian", "aeronian", "telychian"],
    "Middle Silurian": ["middle silurian", "(s2)", "wenlock", "sheinwoodian", "homerian"],
    "Late Silurian": ["late silurian", "(s3)", "ludlow", "pridoli", "gorstian", "ludfordian"],
    "Early Devonian": ["early devonian", "lochkovian", "pragian", "emsian"],
    "Middle Devonian": ["middle devonian", "eifelian", "givetian"],
    "Late Devonian": ["late devonian", "frasnian", "famennian"],
    "Carboniferous": ["carboniferous", "mississippian", "pennsylvanian", "tournaisian", "visean", "serpukhovian", "bashkirian", "moscovian", "kasimovian", "gzhelian"],
    "Permian": ["permian", "cisuralian", "guadalupian", "lopingian", "asselian", "sakmarian", "artinskian", "kungurian", "roadian", "wordian", "capitanian", "wuchiapingian", "changhsingian"],
}

def epoch_of(age):
    """Single precise epoch index or None (uncertain / period-only / range)."""
    if not age or "?" in age or "not verified" in age.lower():
        return None
    low = age.lower()
    hits = {EPOCHS.index(e) for e, kws in KEYWORDS.items() if any(k in low for k in kws)}
    return hits.pop() if len(hits) == 1 else None

PERIOD_SPANS = [
    ("cambrian", (0, 2)), ("ordovician", (3, 5)), ("silurian", (6, 8)),
    ("devonian", (9, 11)), ("carboniferous", (12, 12)), ("permian", (13, 13)),
]

def age_span(age):
    """(lo, hi, label, precise) best-available span, or None if unknown."""
    if not age or "not verified" in age.lower():
        return None
    precise = epoch_of(age)
    if precise is not None:
        return (precise, precise, EPOCHS[precise], True)
    low = age.lower()
    hits = {EPOCHS.index(e) for e, kws in KEYWORDS.items() if any(k in low for k in kws)}
    if "palaeozoic" in low or "paleozoic" in low:
        lo, hi = 0, 8
    elif hits:
        lo, hi = min(hits), max(hits)
    else:
        spans = [s for word, s in PERIOD_SPANS if word in low]
        if not spans:
            return None
        lo, hi = min(s[0] for s in spans), max(s[1] for s in spans)
    if hits:
        label = EPOCHS[lo] if lo == hi else f"{EPOCHS[lo]}–{EPOCHS[hi]}"
    else:
        label = re.sub(r"\([^)]*\)", "", age)
        label = re.sub(r"\bPBDB\b.*$", "", label)
        label = re.sub(r"\s+", " ", label).strip(" ,;")
    if "?" in age and "?" not in label:
        label += " (?)"
    return (lo, hi, label or age.strip(), False)

records = {}
for s in site:
    name = s["scientific_name"].strip()
    genus = re.split(r"[\s(]", name.strip('"“”'))[0].strip('"“”?,')
    path = chain(genus)
    records[s["slug"]] = {
        "slug": s["slug"], "name": name, "genus": genus, "path": path,
        "epoch": epoch_of(s.get("age", "")), "photos": len(s.get("images", [])),
        "span": age_span(s.get("age", "")), "age": s.get("age", ""),
        "cover": s["images"][0]["file"] if s.get("images") else None,
    }

def reps_for(rec, level):
    """Best representative per epoch within same family/superfamily."""
    node = rec["path"].get(level) if rec["path"] else None
    if not node or rec["epoch"] is None:
        return {}
    best = {}
    for other in records.values():
        if other["slug"] == rec["slug"] or not other["path"] or other["epoch"] is None:
            continue
        if other["path"].get(level) != node or other["epoch"] == rec["epoch"]:
            continue
        cur = best.get(other["epoch"])
        if cur is None or other["photos"] > cur["photos"]:
            best[other["epoch"]] = other
    return best

def build_bridge(rec):
    for level in ("family", "superfamily"):
        best = reps_for(rec, level)
        if not best:
            continue
        before_epochs = sorted(e for e in best if e < rec["epoch"])
        after_epochs = sorted(e for e in best if e > rec["epoch"])
        if not before_epochs and not after_epochs:
            continue
        picks = []  # (epoch, label)
        if before_epochs:
            picks.append((before_epochs[-1], "Before"))
        if after_epochs:
            picks.append((after_epochs[0], "After"))
        # one extra "Even" card on the side with the larger epoch span
        extra = []
        if len(before_epochs) > 1:
            extra.append((before_epochs[0], "Even before", rec["epoch"] - before_epochs[0]))
        if len(after_epochs) > 1:
            extra.append((after_epochs[-1], "Even after", after_epochs[-1] - rec["epoch"]))
        if extra and len(picks) < 3:
            e, label, _ = max(extra, key=lambda x: x[2])
            picks.append((e, label))
        cards = []
        for epoch, label in sorted(picks):
            r = best[epoch]
            cards.append({"label": label, "slug": r["slug"], "name": r["name"],
                          "epoch": EPOCHS[epoch], "cover": r["cover"]})
        self_card = {"label": "This species", "slug": rec["slug"], "name": rec["name"],
                     "epoch": EPOCHS[rec["epoch"]], "cover": rec["cover"], "self": True}
        cards.append(self_card)
        cards.sort(key=lambda c: EPOCHS.index(c["epoch"]))
        return {"level": level, "group": rec["path"][level], "cards": cards}
    return None

def build_fallback_bridge(rec):
    """Earliest / itself / Latest when no epoch-spread bridge exists."""
    if not rec["path"]:
        return None, "unmatched"
    pools = {}
    for level in ("family", "superfamily"):
        node = rec["path"].get(level)
        if node:
            pools[level] = [o for o in records.values()
                            if o["slug"] != rec["slug"] and o["path"]
                            and o["path"].get(level) == node]
    level = None
    if len(pools.get("family", [])) >= 2:
        level = "family"
    elif pools.get("superfamily"):
        level = "superfamily"
    elif pools.get("family"):
        level = "family"
    if not level:
        return None, "no_family_or_superfamily_pool"
    pool = pools[level]
    dated = [o for o in pool if o["span"]]
    candidates = dated or pool
    # earliest: lowest span, precise first, then most photos
    earliest = min(candidates, key=lambda o: (
        o["span"][0] if o["span"] else 99,
        not o["span"][3] if o["span"] else True,
        o["span"][1] if o["span"] else 99,
        -o["photos"]))
    rest = [o for o in candidates if o["slug"] != earliest["slug"]]
    latest = max(rest, key=lambda o: (
        o["span"][1] if o["span"] else -1,
        o["span"][3] if o["span"] else False,
        o["span"][0] if o["span"] else -1,
        o["photos"])) if rest else None

    def card(label, r, self_card=False):
        label_age = r["span"][2] if r["span"] else "Age not verified"
        c = {"label": label, "slug": r["slug"], "name": r["name"],
             "epoch": label_age, "cover": r["cover"]}
        if self_card:
            c["self"] = True
        return c

    self_card = card("This species", rec, True)
    if latest is None:
        # single other taxon: place by relative age, honestly 2 cards
        other = earliest
        if rec["span"] and other["span"] and other["span"][0] > rec["span"][1]:
            cards = [self_card, card("Latest", other)]
        else:
            cards = [card("Earliest", other), self_card]
        reps = [other]
    else:
        cards = [card("Earliest", earliest), self_card, card("Latest", latest)]
        reps = [earliest, latest]
    bridge = {"level": level, "group": rec["path"][level], "cards": cards,
              "fallback": "earliest_latest"}
    uncertain = any(not r["span"] or not r["span"][3] for r in reps)
    return bridge, ("uncertain_rep_age" if uncertain else "precise_rep_age")

out = {}
stats = collections.Counter()
for rec in records.values():
    if not rec["path"]:
        stats["unmatched"] += 1
        continue
    entry = {"path": rec["path"]}
    stats["staircase"] += 1
    bridge = build_bridge(rec)
    if not bridge:
        bridge, bucket = build_fallback_bridge(rec)
        if bridge:
            stats[f"fallback_{bridge['level']}"] += 1
            stats[f"fallback_{bucket}"] += 1
        else:
            stats[f"no_bridge_{bucket}"] += 1
    if bridge:
        entry["bridge"] = bridge
        stats[f"bridge_{bridge['level']}"] += 1
        stats[f"cards_{len(bridge['cards'])}"] += 1
    else:
        stats["no_bridge"] += 1
    out[rec["slug"]] = entry

payload = {
    "generated": "2026-12-17",
    "source": "Taxonomy: Jell & Adrain 2003 (Treatise) via Gon trilobite genus list; representatives from Deep Time Studio archive",
    "total_taxa": len(records),
    "stats": dict(stats),
    "entries": out,
}
dest = os.path.join(ROOT, "data/trilobites/bridge.json")
json.dump(payload, open(dest, "w"), indent=1, ensure_ascii=False)
print("total", len(records), dict(stats))
for slug in ("eldredgeops-rana", "elrathia-kingii"):
    print(slug, json.dumps(out.get(slug), ensure_ascii=False))
