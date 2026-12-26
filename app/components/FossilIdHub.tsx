"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const regionNames =
  typeof Intl !== "undefined" && "DisplayNames" in Intl
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;

/** Country label: fall back to Intl region names when data only has a code. */
function countryLabel(cc: string, name: string): string {
  if (name && name !== cc && name.length > 2) return name;
  try {
    return regionNames?.of(cc) ?? name ?? cc;
  } catch {
    return name || cc;
  }
}


/**
 * FossilIdHub — the homepage fossil-identification wizard.
 *
 * Flow: (0) where was it found — country, then state/province, skippable;
 * (1) what shape is it — picture cards pick the group; (2) 1–3 group-level
 * questions with pictures in words; (3) a shortlist of similar species.
 *
 * Results have TWO sections. Section 1, "In our photo archive", is the
 * 3,312-species identification coverage (of 3,524 archive taxa; shark
 * teeth not covered yet) with photos, age, locality and a link to the live
 * species detail page. Section 2, "Also in PBDB — not in our archive yet",
 * is the PBDB-centred backbone: the top PBDB genera for the group that
 * match the place (ranked by occurrence count in that place), with PBDB
 * info only — name, rank, parent taxon, author, age range, occurrence
 * count, distribution — and no photo. PBDB taxa carry NO prose
 * description, so none is shown or invented; they are labelled
 * "possible, needs more detail", never an exact ID.
 *
 * Honest promise only: the hub narrows to a few likely matches. It never
 * claims an exact species ID from a fragment. All data is static JSON built
 * at build time (species archive + PBDB occurrence enrichment + PBDB taxon
 * pull); there is no backend, no model training and no photo AI.
 * Occurrence and taxon data: PBDB (CC-BY 4.0).
 */

type TraitMap = Record<string, string>;

type ShapeDef = {
  id: string;
  group: string | null;
  label: string;
  hint: string;
  icon: string;
  trait: TraitMap | null;
};

type QuestionOption = {
  id: string;
  label: string;
  hint: string;
  trait: TraitMap | null;
};

type QuestionDef = {
  id: string;
  text: string;
  options: QuestionOption[];
};

type KeyJson = {
  version: number;
  groups: Record<string, { label: string; plural: string; detailBase: string; archive: string }>;
  shapes: ShapeDef[];
  questions: Record<string, QuestionDef[]>;
  traits: Record<string, Record<string, TraitMap>>;
  traitLabels: Record<string, string>;
  countryNames: Record<string, string>;
};

type CountryEntry = {
  cc: string;
  name: string;
  n: number;
  states: string[];
};

type CountriesJson = {
  version: number;
  generated: string;
  countries: CountryEntry[];
};

type PbEntry = {
  id: string | null;
  noc: number;
  co: Record<string, string[]>;
  fm: string[];
  amn: number | null;
  amx: number | null;
  syn?: string;
  an?: string;
};

type IndexSpecies = {
  s: string;
  n: string;
  g: string;
  a: string;
  p: string[];
  c: string;
  d: number;
  t: TraitMap | null;
  pb: PbEntry | null;
};

type GroupIndex = {
  group: string;
  total: number;
  generated: string;
  species: IndexSpecies[];
};

type PbdbGenus = {
  n: string;
  t: string;
  r: string;
  p: string;
  a: string;
  eag: number | null;
  lag: number | null;
  ei: string;
  li: string;
  noc: number;
  co: Record<string, number>;
  st: Record<string, Record<string, number>>;
  sm: boolean;
};

type PbdbTaxaJson = {
  version: number;
  generated: string;
  source: string;
  groups: Record<string, { pbdb_taxon: string; pbdb_taxon_id: string; genera: PbdbGenus[] }>;
};

type Step = "location" | "shape" | "questions" | "results" | "other";

/** Umami custom event; no-op when analytics is absent/disabled. */
function trackEvent(name: string, data?: Record<string, string>) {
  const w = window as unknown as {
    umami?: { track: (n: string, d?: Record<string, string>) => void };
  };
  try {
    w.umami?.track(name, data);
  } catch {
    /* analytics must never break identification */
  }
}

type Scored = {
  sp: IndexSpecies;
  score: number;
  reasons: string[];
  unknown: string[];
  commonness: string;
};

type PbdbMatch = {
  g: PbdbGenus;
  locCount: number;
};

const FOSSILID_URL = "https://www.reddit.com/r/fossilid/submit";
const PBDB_SECTION_CAP = 10;

function commonnessFor(noc: number): { label: string; points: number } {
  if (noc >= 100) return { label: "Common", points: 2 };
  if (noc >= 20) return { label: "Uncommon", points: 1 };
  if (noc >= 1) return { label: "Rare", points: 0 };
  return { label: "No PBDB record", points: 0 };
}

/** Compare state/province names ignoring accents and case: PBDB stores
 * both "Quebec" and "Québec" for the same place. */
function normState(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function ageLabelForGenus(g: PbdbGenus): string {
  const interval =
    g.ei && g.li ? (g.ei === g.li ? g.ei : `${g.ei}–${g.li}`) : g.ei || g.li || "";
  const ma =
    g.eag != null && g.lag != null
      ? `${Number(g.eag.toFixed(1))}–${Number(g.lag.toFixed(1))} Ma`
      : "";
  if (interval && ma) return `${interval} (${ma})`;
  if (interval) return interval;
  if (ma) return ma;
  return "Age not in PBDB";
}

type Answer = { key: string; value: string; label: string };

export default function FossilIdHub() {
  const [keyData, setKeyData] = useState<KeyJson | null>(null);
  const [countries, setCountries] = useState<CountriesJson | null>(null);
  const [pbdbTaxa, setPbdbTaxa] = useState<PbdbTaxaJson | null>(null);
  const [loadError, setLoadError] = useState(false);

  const [step, setStep] = useState<Step>("location");
  const [country, setCountry] = useState("");
  const [stateProv, setStateProv] = useState("");
  const [locationSkipped, setLocationSkipped] = useState(false);

  const [shapeId, setShapeId] = useState<string | null>(null);
  const [group, setGroup] = useState<string | null>(null);
  const [groupIndex, setGroupIndex] = useState<GroupIndex | null>(null);
  const [indexLoading, setIndexLoading] = useState(false);

  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [results, setResults] = useState<Scored[] | null>(null);
  const [pbdbResults, setPbdbResults] = useState<PbdbMatch[] | null>(null);
  const [pbdbNote, setPbdbNote] = useState("");
  const [locationNote, setLocationNote] = useState("");
  const [shown, setShown] = useState(6);

  const resultsRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  function markStarted() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("identify_start");
  }

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch("/id/key.json").then((r) => {
        if (!r.ok) throw new Error("key.json");
        return r.json();
      }),
      fetch("/id/countries.json").then((r) => {
        if (!r.ok) throw new Error("countries.json");
        return r.json();
      }),
    ])
      .then(([k, c]) => {
        if (cancelled) return;
        setKeyData(k as KeyJson);
        setCountries(c as CountriesJson);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const countryEntry = useMemo(
    () => countries?.countries.find((c) => c.cc === country),
    [countries, country]
  );

  const questions = useMemo(
    () => (group && keyData ? keyData.questions[group] ?? [] : []),
    [group, keyData]
  );

  const ensurePbdbTaxa = useCallback(async (): Promise<PbdbTaxaJson | null> => {
    if (pbdbTaxa) return pbdbTaxa;
    try {
      const r = await fetch("/id/pbdb-taxa.json");
      if (!r.ok) return null;
      const data = (await r.json()) as PbdbTaxaJson;
      setPbdbTaxa(data);
      return data;
    } catch {
      return null;
    }
  }, [pbdbTaxa]);

  const scoreSpecies = useCallback(
    (
      list: IndexSpecies[],
      loc: { cc: string; state: string } | null,
      traits: Answer[]
    ): Scored[] => {
      const traitMap: TraitMap = {};
      for (const a of traits) traitMap[a.key] = a.value;
      const traitLabels: Record<string, string> = {};
      for (const a of traits) traitLabels[a.key] = a.label;
      const labelFor = (k: string) => keyData?.traitLabels?.[k] ?? k;
      const scored: Scored[] = list.map((sp) => {
        let score = 0;
        const reasons: string[] = [];
        const unknown: string[] = [];
        const pb = sp.pb;
        const noc = pb?.noc ?? 0;
        const common = commonnessFor(noc);
        score += common.points;

        if (loc && pb) {
          const states = pb.co[loc.cc];
          if (states) {
            score += 3;
            reasons.push(
              `Recorded in ${keyData?.countryNames[loc.cc] ?? loc.cc}`
            );
            if (
              loc.state &&
              states.some((s) => normState(s) === normState(loc.state))
            ) {
              score += 2;
              reasons.push(`Recorded in ${loc.state}`);
            }
          }
        }

        if (sp.t) {
          for (const [k, v] of Object.entries(traitMap)) {
            if (sp.t[k] === v) {
              score += 2;
              reasons.push(`Matches: ${traitLabels[k] ?? v}`);
            } else if (sp.t[k] === undefined) {
              unknown.push(labelFor(k));
            }
          }
        } else {
          for (const k of Object.keys(traitMap)) {
            unknown.push(labelFor(k));
          }
        }

        if (sp.d === 1) score += 1;

        return {
          sp,
          score,
          reasons,
          unknown,
          commonness: common.label,
        };
      });
      scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const an = a.sp.pb?.noc ?? 0;
        const bn = b.sp.pb?.noc ?? 0;
        if (bn !== an) return bn - an;
        return a.sp.n.localeCompare(b.sp.n);
      });
      return scored;
    },
    [keyData]
  );

  /** Section 2: PBDB genera for the group, matched by place only (PBDB
   * genera carry no trait data). Ranked by occurrence count in the chosen
   * place, then by global occurrence count. Capped at PBDB_SECTION_CAP. */
  function rankPbdbGenera(
    taxa: PbdbTaxaJson | null,
    grp: string,
    loc: { cc: string; state: string } | null
  ): { matches: PbdbMatch[]; note: string } {
    const genera = taxa?.groups?.[grp]?.genera ?? [];
    const groupLabel = keyData?.groups[grp]?.plural ?? "fossils";
    if (genera.length === 0) return { matches: [], note: "" };
    const normLocState = loc?.state ? normState(loc.state) : "";
    const scored: PbdbMatch[] = [];
    for (const g of genera) {
      if (!loc) {
        scored.push({ g, locCount: 0 });
        continue;
      }
      const countryCount = g.co[loc.cc] ?? 0;
      if (countryCount <= 0) continue;
      let locCount = countryCount;
      if (normLocState) {
        const stateCounts = g.st[loc.cc] ?? {};
        let stateCount = 0;
        for (const [stName, n] of Object.entries(stateCounts)) {
          if (normState(stName) === normLocState) stateCount += n;
        }
        if (stateCount <= 0) continue;
        locCount = stateCount;
      }
      scored.push({ g, locCount });
    }
    scored.sort((a, b) => {
      if (b.locCount !== a.locCount) return b.locCount - a.locCount;
      if (b.g.noc !== a.g.noc) return b.g.noc - a.g.noc;
      return a.g.n.localeCompare(b.g.n);
    });
    const top = scored.slice(0, PBDB_SECTION_CAP);
    let note = "";
    if (!loc) {
      note = `No place given — these are the most common ${groupLabel} genera in PBDB worldwide.`;
    } else if (top.length === 0) {
      const place = normLocState
        ? `${loc.state}, ${keyData?.countryNames[loc.cc] ?? loc.cc}`
        : keyData?.countryNames[loc.cc] ?? loc.cc;
      note = `None of the top PBDB genera are recorded from ${place} yet — these are the most common ${groupLabel} genera worldwide.`;
      const fallback = [...genera]
        .sort((a, b) => b.noc - a.noc || a.n.localeCompare(b.n))
        .slice(0, PBDB_SECTION_CAP)
        .map((g) => ({ g, locCount: 0 }));
      return { matches: fallback, note };
    }
    return { matches: top, note };
  }

  function computeResults(
    list: IndexSpecies[],
    loc: { cc: string; state: string } | null,
    traits: Answer[],
    taxa: PbdbTaxaJson | null
  ): number {
    const all = scoreSpecies(list, loc, traits);
    let resultCount = 0;
    if (loc) {
      const inCountry = all.filter(
        (r) => r.sp.pb && r.sp.pb.co[loc.cc] !== undefined
      );
      if (inCountry.length > 0) {
        setLocationNote("");
        resultCount = Math.min(inCountry.length, 12);
        setResults(inCountry.slice(0, 12));
      } else {
        setLocationNote(
          `No ${keyData?.groups[group ?? ""]?.plural ?? "species"} in our archive are recorded from ${
            keyData?.countryNames[loc.cc] ?? loc.cc
          } yet — these are the most likely matches overall. Compare the photos, and ask the community if yours looks different.`
        );
        resultCount = Math.min(all.length, 12);
        setResults(all.slice(0, 12));
      }
    } else {
      setLocationNote("");
      resultCount = Math.min(all.length, 12);
      setResults(all.slice(0, 12));
    }
    if (group) {
      const { matches, note } = rankPbdbGenera(taxa, group, loc);
      setPbdbResults(matches);
      setPbdbNote(note);
    } else {
      setPbdbResults([]);
      setPbdbNote("");
    }
    return resultCount;
  }

  function pickShape(shape: ShapeDef) {
    setShapeId(shape.id);
    if (!shape.group) {
      setStep("other");
      return;
    }
    setGroup(shape.group);
    setQIndex(0);
    setAnswers(
      shape.trait
        ? Object.entries(shape.trait).map(([key, value]) => ({
            key,
            value,
            label: shape.label,
          }))
        : []
    );
    setIndexLoading(true);
    fetch(`/id/${shape.group}.json`)
      .then((r) => {
        if (!r.ok) throw new Error("group index");
        return r.json();
      })
      .then((idx: GroupIndex) => {
        setGroupIndex(idx);
        setIndexLoading(false);
        setStep("questions");
      })
      .catch(() => {
        setIndexLoading(false);
        setLoadError(true);
      });
  }

  function answerQuestion(opt: QuestionOption) {
    if (!group) return;
    const nextAnswers = [...answers];
    if (opt.trait) {
      for (const [key, value] of Object.entries(opt.trait)) {
        nextAnswers.push({ key, value, label: opt.label });
      }
    }
    setAnswers(nextAnswers);
    if (qIndex + 1 < questions.length) {
      setQIndex(qIndex + 1);
      return;
    }
    void finish(nextAnswers);
  }

  async function finish(traits: Answer[]) {
    if (!groupIndex) return;
    const loc =
      !locationSkipped && country
        ? { cc: country, state: stateProv }
        : null;
    const taxa = await ensurePbdbTaxa();
    const resultCount = computeResults(groupIndex.species, loc, traits, taxa);
    trackEvent("identify_result", {
      candidates: resultCount === 0 ? "0" : resultCount <= 5 ? "1-5" : "6+",
      group: group ?? "",
    });
    setShown(6);
    setStep("results");
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  function startOver() {
    startedRef.current = false;
    setStep("location");
    setCountry("");
    setStateProv("");
    setLocationSkipped(false);
    setShapeId(null);
    setGroup(null);
    setGroupIndex(null);
    setQIndex(0);
    setAnswers([]);
    setResults(null);
    setPbdbResults(null);
    setPbdbNote("");
    setLocationNote("");
    setShown(6);
  }

  const groupLabel = group && keyData ? keyData.groups[group]?.label ?? group : "";
  const groupDef = group && keyData ? keyData.groups[group] : null;

  return (
    <section id="fossil-id" className="fossil-id" aria-label="What fossil is this?">
      <div className="fossil-id__head">
        <p className="fossil-id__eyebrow">Deep Time Studio · Fossil Identification</p>
        <h1 className="fossil-id__title">What fossil is this?</h1>
        <p className="fossil-id__sub">
          Answer three quick questions and compare your find with{" "}
          <strong>3,312 species</strong> with real fossil photos — ammonites,
          trilobites and brachiopods (shark tooth identification coming
          soon). No sign-up, no photo upload, free.
        </p>
      </div>

      {loadError ? (
        <p className="fossil-id__error" role="alert">
          The identification data could not be loaded. Please refresh the page,
          or browse the{" "}
          <a href="/archive/trilobites">fossil archive</a> directly.
        </p>
      ) : !keyData || !countries ? (
        <p className="fossil-id__loading">Loading the identification guide…</p>
      ) : (
        <>
          <ol className="fossil-id__steps" aria-label="Identification progress">
            <li className={step === "location" ? "is-active" : ""}>1 · Where</li>
            <li className={step === "shape" ? "is-active" : ""}>2 · Shape</li>
            <li className={step === "questions" ? "is-active" : ""}>3 · Details</li>
            <li className={step === "results" ? "is-active" : ""}>4 · Matches</li>
          </ol>

          {step === "location" ? (
            <div className="fossil-id__panel">
              <h2 className="fossil-id__q">Where did you find it?</h2>
              <p className="fossil-id__hint">
                Place narrows the shortlist — a fossil found in Texas is unlikely
                to be a species only recorded in China. Skip this if you are not sure.
              </p>
              <div className="fossil-id__fields">
                <label className="fossil-id__field">
                  <span>Country</span>
                  <select
                    value={country}
                    onChange={(e) => {
                      setCountry(e.target.value);
                      setStateProv("");
                    }}
                  >
                    <option value="">Select a country…</option>
                    {countries.countries.map((c) => (
                      <option key={c.cc} value={c.cc}>
                        {countryLabel(c.cc, c.name)} ({c.n} species recorded)
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {countryEntry && countryEntry.states.length > 0 ? (
                <div className="fossil-id__state-block">
                  <p className="fossil-id__state-title">
                    Narrow it to a state or province? (optional — helps a lot)
                  </p>
                  <p className="fossil-id__state-hint">
                    Pick a state if you know it — for example Texas, Montana
                    or California. A fossil found in Texas is unlikely to be
                    a species only recorded elsewhere.
                  </p>
                  <label className="fossil-id__field">
                    <span>State / province</span>
                    <select
                      value={stateProv}
                      onChange={(e) => setStateProv(e.target.value)}
                    >
                      <option value="">Anywhere in {countryLabel(countryEntry.cc, countryEntry.name)}</option>
                      {countryEntry.states.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ) : null}
              <div className="fossil-id__actions">
                <button
                  type="button"
                  className="fossil-id__btn fossil-id__btn--primary"
                  onClick={() => { markStarted(); setStep("shape"); }}
                >
                  Continue →
                </button>
                <button
                  type="button"
                  className="fossil-id__btn"
                  onClick={() => {
                    markStarted();
                    setLocationSkipped(true);
                    setStep("shape");
                  }}
                >
                  I don&apos;t know where it was found
                </button>
              </div>
            </div>
          ) : null}

          {step === "shape" ? (
            <div className="fossil-id__panel">
              <h2 className="fossil-id__q">What shape is it?</h2>
              <p className="fossil-id__hint">
                Pick the closest match. The shape decides which group we search.
              </p>
              <div className="fossil-id__shapes">
                {keyData.shapes.map((shape) => (
                  <button
                    key={shape.id}
                    type="button"
                    className="fossil-id__shape"
                    onClick={() => pickShape(shape)}
                    disabled={indexLoading}
                  >
                    <span className="fossil-id__shape-icon" aria-hidden="true">
                      {shape.icon}
                    </span>
                    <span className="fossil-id__shape-label">{shape.label}</span>
                    <span className="fossil-id__shape-hint">{shape.hint}</span>
                  </button>
                ))}
              </div>
              {indexLoading ? (
                <p className="fossil-id__loading">Loading species…</p>
              ) : null}
              <div className="fossil-id__actions">
                <button
                  type="button"
                  className="fossil-id__btn"
                  onClick={() => setStep("location")}
                >
                  ← Back
                </button>
              </div>
            </div>
          ) : null}

          {step === "questions" && group ? (
            <div className="fossil-id__panel">
              <h2 className="fossil-id__q">
                {groupLabel} · Question {qIndex + 1} of {questions.length}
              </h2>
              {questions[qIndex] ? (
                <>
                  <p className="fossil-id__q-text">{questions[qIndex].text}</p>
                  <div className="fossil-id__options">
                    {questions[qIndex].options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="fossil-id__option"
                        onClick={() => answerQuestion(opt)}
                      >
                        <span className="fossil-id__option-label">{opt.label}</span>
                        {opt.hint ? (
                          <span className="fossil-id__option-hint">{opt.hint}</span>
                        ) : null}
                      </button>
                    ))}
                  </div>
                </>
              ) : null}
              <div className="fossil-id__actions">
                <button
                  type="button"
                  className="fossil-id__btn"
                  onClick={() => {
                    if (qIndex > 0) setQIndex(qIndex - 1);
                    else setStep("shape");
                  }}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="fossil-id__btn"
                  onClick={() => void finish(answers)}
                >
                  Skip to matches →
                </button>
              </div>
            </div>
          ) : null}

          {step === "other" ? (
            <div className="fossil-id__panel">
              <h2 className="fossil-id__q">
                {shapeId === "stem"
                  ? "Star-shaped pieces are usually crinoid stems"
                  : "This hub covers three groups"}
              </h2>
              {shapeId === "stem" ? (
                <p className="fossil-id__hint">
                  Those little star- or disc-shaped pieces are{" "}
                  <strong>columnals</strong> — the stem segments of a crinoid
                  (sea lily), a stalked animal related to starfish. They are
                  among the most common fossils in limestone, but a stem piece
                  alone almost never identifies to species — usually only as
                  &ldquo;crinoid&rdquo;. We don&rsquo;t have a crinoid species
                  archive yet, so the best next step is the community:
                </p>
              ) : (
                <p className="fossil-id__hint">
                  Right now we can identify <strong>ammonites</strong> (coiled
                  or straight shells), <strong>trilobites</strong> (segmented
                  bodies) and <strong>brachiopods</strong> (two-valved
                  fan-shaped shells) — 3,312 species with photos. Shark
                  teeth are not covered yet (identification coming soon);
                  the archive holds 80 fossil shark tooth taxa to browse. If
                  your fossil is something else — a coral, a plant — the best
                  next step is the community:
                </p>
              )}
              <div className="fossil-id__actions">
                <a
                  className="fossil-id__btn fossil-id__btn--primary"
                  href={FOSSILID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask r/fossilid — post a photo ↗
                </a>
                <button
                  type="button"
                  className="fossil-id__btn"
                  onClick={() => setStep("shape")}
                >
                  ← Back to shapes
                </button>
              </div>
            </div>
          ) : null}

          {step === "results" && results ? (
            <div className="fossil-id__panel" ref={resultsRef}>
              <h2 className="fossil-id__q">
                Likely matches{groupLabel ? ` — ${groupLabel}` : ""}
              </h2>
              <p className="fossil-id__hint">
                These are the closest matches — <strong>likely,
                not certain</strong>. Compare the photos, check the age and the
                place, and tap a species to see the full specimen page.
              </p>
              {locationNote ? (
                <p className="fossil-id__note" role="status">{locationNote}</p>
              ) : null}

              <h3 className="fossil-id__section-title">In our photo archive</h3>
              <div className="fossil-id__results">
                {results.slice(0, shown).map((r) => {
                  const detailUrl = groupDef
                    ? r.sp.d === 1
                      ? `${groupDef.detailBase}/${r.sp.s}`
                      : `${groupDef.archive}?q=${encodeURIComponent(r.sp.n)}`
                    : "#";
                  const pbCountries = r.sp.pb
                    ? Object.keys(r.sp.pb.co).slice(0, 3)
                    : [];
                  return (
                    <a
                      key={`${r.sp.s}`}
                      className="fossil-id__card"
                      href={detailUrl}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="fossil-id__card-img"
                        src={r.sp.c}
                        alt={`${r.sp.n}, a ${groupLabel.toLowerCase()} fossil`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="fossil-id__card-body">
                        <span className="fossil-id__card-name">
                          <em>{r.sp.n}</em>
                        </span>
                        <span className="fossil-id__card-meta">
                          {r.sp.a || "Age not verified"}
                        </span>
                        <span className="fossil-id__card-meta">
                          {r.sp.pb?.syn
                            ? `PBDB lists this as a synonym of ${r.sp.pb.syn} — no separate occurrence record`
                            : pbCountries.length > 0
                              ? `Recorded in: ${pbCountries
                                  .map((cc) => keyData.countryNames[cc] ?? cc)
                                  .join(", ")}`
                              : "Occurrence data not in PBDB"}
                        </span>
                        {r.sp.pb?.an ? (
                          <span className="fossil-id__card-meta">
                            PBDB records under {r.sp.pb.an}
                          </span>
                        ) : null}
                        <span className="fossil-id__card-common">
                          {r.commonness}
                          {r.sp.pb && r.sp.pb.noc > 0
                            ? ` · ${r.sp.pb.noc} PBDB records`
                            : ""}
                        </span>
                        {r.reasons.length > 0 ? (
                          <span className="fossil-id__reasons">
                            {r.reasons.slice(0, 3).map((reason) => (
                              <span
                                key={reason}
                                className="fossil-id__reason"
                              >
                                ✓ {reason}
                              </span>
                            ))}
                          </span>
                        ) : null}
                        {r.unknown.length > 0 ? (
                          <span className="fossil-id__unknown">
                            {r.unknown.join(", ")}: not recorded for this genus
                          </span>
                        ) : null}
                      </span>
                    </a>
                  );
                })}
              </div>
              {results.length > shown ? (
                <div className="fossil-id__actions">
                  <button
                    type="button"
                    className="fossil-id__btn"
                    onClick={() => setShown(shown + 6)}
                  >
                    Show more matches ({results.length - shown} left)
                  </button>
                </div>
              ) : null}

              {pbdbResults && pbdbResults.length > 0 ? (
                <>
                  <h3 className="fossil-id__section-title">
                    Also in PBDB — not in our archive yet
                  </h3>
                  <p className="fossil-id__hint">
                    These genera match your group and place in the
                    Paleobiology Database, but we don&apos;t have photos of
                    them yet. They are <strong>possible matches — you will
                    need more detail (or a photo) to confirm</strong>. No
                    description is shown because PBDB does not publish one
                    for these taxa.
                  </p>
                  {pbdbNote ? (
                    <p className="fossil-id__note" role="status">{pbdbNote}</p>
                  ) : null}
                  <div className="fossil-id__pbdb-list">
                    {pbdbResults.map((m) => {
                      const g = m.g;
                      const topCountries = Object.entries(g.co)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 3)
                        .map(([cc]) => keyData.countryNames[cc] ?? cc);
                      return (
                        <div key={g.t} className="fossil-id__pbdb-card">
                          <span className="fossil-id__pbdb-name">
                            <em>{g.n}</em>
                            {g.a ? (
                              <span className="fossil-id__pbdb-author"> {g.a}</span>
                            ) : null}
                          </span>
                          <span className="fossil-id__pbdb-meta">
                            Genus · {ageLabelForGenus(g)}
                          </span>
                          {g.p ? (
                            <span className="fossil-id__pbdb-meta">
                              Parent taxon: {g.p}
                            </span>
                          ) : null}
                          <span className="fossil-id__pbdb-meta">
                            {topCountries.length > 0
                              ? `Recorded in: ${topCountries.join(", ")}`
                              : "No country-coded occurrences in PBDB"}
                          </span>
                          <span className="fossil-id__pbdb-common">
                            {g.noc} PBDB records · No photo yet — not in our archive
                          </span>
                          <span className="fossil-id__pbdb-tag">
                            Possible match — needs more detail · PBDB {g.t}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : null}

              <div className="fossil-id__foot">
                <p>
                  Still not sure?{" "}
                  <a href={FOSSILID_URL} target="_blank" rel="noopener noreferrer">
                    Post a photo on r/fossilid ↗
                  </a>{" "}
                  — include where you found it and a coin for scale.
                </p>
                <p>
                  Occurrence and taxon data:{" "}
                  <a
                    href="https://paleobiodb.org"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Paleobiology Database (PBDB)
                  </a>
                  , CC-BY 4.0. Taxon names, age ranges, occurrence counts and
                  distributions in both sections come from PBDB. Photos and
                  species data: Deep Time Studio fossil archive.
                </p>
                <p>
                  <button
                    type="button"
                    className="fossil-id__btn"
                    onClick={startOver}
                  >
                    ↺ Identify another fossil
                  </button>{" "}
                  <button
                    type="button"
                    className="fossil-id__btn"
                    onClick={() => window.print()}
                  >
                    Print my ID chart
                  </button>
                </p>
              </div>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
