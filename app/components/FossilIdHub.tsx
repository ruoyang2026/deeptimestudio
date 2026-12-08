"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/**
 * FossilIdHub — the homepage fossil-identification wizard.
 *
 * Flow: (0) where was it found — country, then state/province, skippable;
 * (1) what shape is it — picture cards pick the group; (2) 1–3 group-level
 * questions with pictures in words; (3) a shortlist of 3–8 similar species
 * with photos, age, locality and why each one matches.
 *
 * Honest promise only: the hub narrows to a few likely matches. It never
 * claims an exact species ID from a fragment. All data is static JSON built
 * at build time (species archive + PBDB occurrence enrichment); there is no
 * backend, no model training and no photo AI. Occurrence data: PBDB (CC-BY 4.0).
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

type Step = "location" | "shape" | "questions" | "results" | "other";

type Scored = {
  sp: IndexSpecies;
  score: number;
  reasons: string[];
  commonness: string;
};

const FOSSILID_URL = "https://www.reddit.com/r/fossilid/submit";

function commonnessFor(noc: number): { label: string; points: number } {
  if (noc >= 100) return { label: "Common", points: 2 };
  if (noc >= 20) return { label: "Uncommon", points: 1 };
  if (noc >= 1) return { label: "Rare", points: 0 };
  return { label: "No PBDB record", points: 0 };
}

type Answer = { key: string; value: string; label: string };

export default function FossilIdHub() {
  const [keyData, setKeyData] = useState<KeyJson | null>(null);
  const [countries, setCountries] = useState<CountriesJson | null>(null);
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
  const [locationNote, setLocationNote] = useState("");
  const [shown, setShown] = useState(6);

  const resultsRef = useRef<HTMLDivElement>(null);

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
      const scored: Scored[] = list.map((sp) => {
        let score = 0;
        const reasons: string[] = [];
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
            if (loc.state && states.includes(loc.state)) {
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
            }
          }
        }

        if (sp.d === 1) score += 1;

        return {
          sp,
          score,
          reasons,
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

  function computeResults(
    list: IndexSpecies[],
    loc: { cc: string; state: string } | null,
    traits: Answer[]
  ) {
    const all = scoreSpecies(list, loc, traits);
    if (loc) {
      const inCountry = all.filter(
        (r) => r.sp.pb && r.sp.pb.co[loc.cc] !== undefined
      );
      if (inCountry.length > 0) {
        setLocationNote("");
        setResults(inCountry.slice(0, 12));
        return;
      }
      setLocationNote(
        `No ${keyData?.groups[group ?? ""]?.plural ?? "species"} in our archive are recorded from ${
          keyData?.countryNames[loc.cc] ?? loc.cc
        } yet — these are the most likely matches overall. Compare the photos, and ask the community if yours looks different.`
      );
      setResults(all.slice(0, 12));
      return;
    }
    setLocationNote("");
    setResults(all.slice(0, 12));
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
    finish(nextAnswers);
  }

  function finish(traits: Answer[]) {
    if (!groupIndex) return;
    const loc =
      !locationSkipped && country
        ? { cc: country, state: stateProv }
        : null;
    computeResults(groupIndex.species, loc, traits);
    setShown(6);
    setStep("results");
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  function startOver() {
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
          <strong>2,606 species</strong> with real fossil photos — ammonites,
          trilobites and brachiopods. No sign-up, no photo upload, free.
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
                        {c.name} ({c.n} species recorded)
                      </option>
                    ))}
                  </select>
                </label>
                {countryEntry && countryEntry.states.length > 0 ? (
                  <label className="fossil-id__field">
                    <span>State / province (optional)</span>
                    <select
                      value={stateProv}
                      onChange={(e) => setStateProv(e.target.value)}
                    >
                      <option value="">Anywhere in {countryEntry.name}</option>
                      {countryEntry.states.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>
              <div className="fossil-id__actions">
                <button
                  type="button"
                  className="fossil-id__btn fossil-id__btn--primary"
                  onClick={() => setStep("shape")}
                >
                  Continue →
                </button>
                <button
                  type="button"
                  className="fossil-id__btn"
                  onClick={() => {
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
                  onClick={() => finish(answers)}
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
                  fan-shaped shells) — 2,606 species with photos. If your
                  fossil is something else — a coral, a shark tooth, a plant —
                  the best next step is the community:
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
                These are the closest matches in our archive — <strong>likely,
                not certain</strong>. Compare the photos, check the age and the
                place, and tap a species to see the full specimen page.
              </p>
              {locationNote ? (
                <p className="fossil-id__note" role="status">{locationNote}</p>
              ) : null}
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
                          {pbCountries.length > 0
                            ? `Recorded in: ${pbCountries
                                .map((cc) => keyData.countryNames[cc] ?? cc)
                                .join(", ")}`
                            : "Occurrence data not in PBDB"}
                        </span>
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
              <div className="fossil-id__foot">
                <p>
                  Still not sure?{" "}
                  <a href={FOSSILID_URL} target="_blank" rel="noopener noreferrer">
                    Post a photo on r/fossilid ↗
                  </a>{" "}
                  — include where you found it and a coin for scale.
                </p>
                <p>
                  Occurrence data:{" "}
                  <a
                    href="https://paleobiodb.org"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Paleobiology Database (PBDB)
                  </a>
                  , CC-BY 4.0. Photos and species data: Deep Time Studio fossil
                  archive.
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
