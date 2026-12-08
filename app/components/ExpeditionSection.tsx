"use client";

import { useState } from "react";
import { GUMROAD_VOL1_URL } from "../../lib/site";

type World = {
  id: string;
  name: string;
  status: "live" | "soon";
};

const WORLDS: World[] = [
  { id: "vol1", name: "Triassic Seas Vol. 1", status: "live" },
  { id: "vol2", name: "Triassic Seas Vol. 2", status: "soon" },
];

export default function ExpeditionSection() {
  const [world, setWorld] = useState("vol1");
  const activeWorld = WORLDS.find((w) => w.id === world) ?? WORLDS[0];

  return (
    <section className="expedition" aria-label="The expedition so far">
      {/* 1. World tabs + counts */}
      <div className="expedition__topbar">
        <div className="expedition__tabs" role="tablist" aria-label="Worlds">
          {WORLDS.map((w) =>
            w.status === "live" ? (
              <button
                key={w.id}
                role="tab"
                aria-selected={world === w.id}
                className={`expedition__tab${world === w.id ? " is-active" : ""}`}
                onClick={() => setWorld(w.id)}
              >
                {w.name}
              </button>
            ) : (
              <span key={w.id} className="expedition__tab is-disabled" aria-disabled="true">
                {w.name} · Soon
              </span>
            )
          )}
        </div>
        <div className="expedition__counts">
          <span>1 world</span>
        </div>
      </div>

      {/* 2. Scene cards for active world */}
      {activeWorld.id === "vol1" ? (
        <div className="expedition__scenes">
          <a
            className="scene-card"
            href={GUMROAD_VOL1_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="scene-card__cover"
              src="/expedition/vol1-experience.webp"
              alt="Experience Pack — Triassic seascape with Mixosaurus and Lashanichthys"
              loading="lazy"
              decoding="async"
            />
            <span className="scene-card__body">
              <span className="scene-card__title">
                Experience Pack <span className="scene-card__badge">Vol. 1</span>
              </span>
              <span className="scene-card__desc">
                Mixosaurus hunting a Lashanichthys school — both in 1:1 3D.
              </span>
              <span className="scene-card__meta">Interactive demo included</span>
              <span className="scene-card__btn">$19.99 — Own Vol. 1</span>
            </span>
          </a>

          <div className="scene-card is-disabled" aria-disabled="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="scene-card__cover"
              src="/expedition/vol2-full.webp"
              alt="Full Pack preview — Triassic marine fauna"
              loading="lazy"
              decoding="async"
            />
            <span className="scene-card__body">
              <span className="scene-card__title">
                Full Pack <span className="scene-card__badge is-soon">Coming soon</span>
              </span>
              <span className="scene-card__desc">
                Full fauna — 6 fishes + 3 marine reptiles (in production).
              </span>
              <span className="scene-card__btn is-disabled">Coming soon</span>
            </span>
          </div>
        </div>
      ) : null}
    </section>
  );
}
