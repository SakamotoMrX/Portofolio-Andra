// Copyright (C) 2025 Andra (SakamotoMrX)
// pieces the home page, the work page and the project pages share
"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import data from "@/json/data.json";
import { paint } from "@/data/paint.mjs";

export const projects = data.Projects.filter((p) => p.show);
export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
export const MAIL = "mailto:andrahijati@gmail.com?subject=Internship%20for%20Andra";

// shortcut: a no-cors fetch only proves the host answered, not that it returned 200; upgrade to a server-side check if a real status code is needed.
async function ping(url) {
  const t = performance.now();
  try {
    await fetch(url, { mode: "no-cors", cache: "no-store", signal: AbortSignal.timeout(8000) });
    return { state: "up", ms: Math.round(performance.now() - t) };
  } catch {
    return { state: "down" };
  }
}

// every listed site, pinged once from the visitor's browser
export function useStatus() {
  const [status, setStatus] = useState({});
  useEffect(() => {
    projects.forEach((x) => ping(x.preview).then((r) => setStatus((m) => ({ ...m, [x.slug]: r }))));
  }, []);
  const checked = Object.values(status);
  const up = checked.filter((s) => s.state === "up").length;
  const done = checked.length === projects.length;
  const [slug, latest] = Object.entries(status).at(-1) ?? [];
  const line = latest && (latest.state === "up" ? `[OK] ${bySlug[slug].title}, ${latest.ms} ms` : `[--] ${bySlug[slug].title}, not responding`);
  return { status, up, done, online: done ? `${up} of ${projects.length} sites online now` : line || "Checking the sites" };
}

export function Status({ s }) {
  return (
    <span className="status small" data-state={s?.state}>
      <i aria-hidden="true" />
      {!s ? "Checking" : s.state === "up" ? `Online, ${s.ms} ms` : "Not responding"}
    </span>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function Shot({ src, alt, w, h, sizes, priority }) {
  return (
    <span className="shot">
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} />
    </span>
  );
}

// one shipped site as a shipping container; its light is the site's real answer to this visitor
// i is its turn in the opening, when the crane sets the yard down
export function Box({ p, s, i }) {
  return (
    <a className="box side" style={{ ...paint(p.slug), "--i": i }} href={p.preview} target="_blank" rel="noopener noreferrer">
      <span className="marks small">
        <span>{p.tech.join(", ")}</span>
        <Status s={s} />
      </span>
      <span className="name">{p.title}</span>
    </a>
  );
}

// a site on the home page: the whole width is one container's side, with the site on it
export function Bay({ p, s }) {
  return (
    <article className="bay side" style={paint(p.slug)}>
      <div className="wrap">
        <div>
          <h3 className="name">{p.title}</h3>
          <p className="lead">{p.desc[0]}</p>
          <p className="marks small">
            <span>{p.tech.join(", ")}</span>
            <Status s={s} />
          </p>
          <a className="btn paint" href={p.preview} target="_blank" rel="noopener noreferrer">
            Open the live site
            <Arrow />
          </a>
        </div>
        <Shot src={p.thumbnail} alt={`${p.title}, the live site`} w={2880} h={1800} sizes="(max-width: 960px) 100vw, 56vw" />
      </div>
    </article>
  );
}

// a site on the work page: its container, opened
export function Unit({ p, s }) {
  return (
    <article className="unit">
      <Box p={p} s={s} />
      <Shot src={p.thumbnail} alt={`${p.title}, the live site`} w={2880} h={1800} sizes="(max-width: 760px) 100vw, 33vw" />
      <p>{p.desc[0]}</p>
    </article>
  );
}

const LINKS = [
  ["GitHub", "https://github.com/SakamotoMrX"],
  ["Instagram", "https://www.instagram.com/andrahijati"],
  ["Facebook", "https://web.facebook.com/andra.nugroho.921"],
];

// the ask on one last container, and the quay it stands on
export function Close() {
  return (
    <footer id="contact" className="close">
      <div className="ask-side side" style={paint("docker")}>
        <div className="wrap">
          <h2>Looking for an intern?</h2>
          <div>
            <p className="lead">I&apos;m looking for an internship in DevOps, system administration or web development. Email me and I&apos;ll reply with anything you need.</p>
            <a className="btn paint" href={MAIL}>
              Email Andra
            </a>
          </div>
        </div>
      </div>
      <div className="foot wrap small">
        <span>Andra, junior DevOps. Bogor, {new Date().getFullYear()}</span>
        <ul>
          <li>
            <a href="mailto:andrahijati@gmail.com">andrahijati@gmail.com</a>
          </li>
          {LINKS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/projects">Work</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
