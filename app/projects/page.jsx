// Copyright (C) 2025 Andra (SakamotoMrX)
"use client";
import Assistant from "@/components/Assistant";
import { Close, Unit, projects, useStatus } from "@/components/site";

const GROUPS = [
  ["For businesses", ["kbn", "nexotech", "gedung"]],
  ["Apps and tools", ["nur-quran", "ascii"]],
  ["Courses I wrote", ["docker", "bash", "tkj"]],
];
// a site added to data.json without a group still shows, under its own heading
const known = GROUPS.flatMap(([, slugs]) => slugs);
const groups = [...GROUPS.map(([title, slugs]) => [title, slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)]), ["More", projects.filter((p) => !known.includes(p.slug))]].filter(
  ([, items]) => items.length,
);

export default function Page() {
  const { status, online } = useStatus();
  return (
    <div className="home">
      <section className="top">
        <div className="wrap">
          <h1>{projects.length} sites shipped.</h1>
          <p className="lead">All from {projects[0].year}: company sites, a booking system, a Quran reader and three courses I wrote. Each one opens the live site.</p>
          <p className="small" aria-live="polite">
            {online}
          </p>
        </div>
      </section>

      <div id="work" className="groups wrap">
        {groups.map(([title, items]) => (
          <section key={title}>
            <h2>{title}</h2>
            <div>
              {items.map((p) => (
                <Unit key={p.slug} p={p} s={status[p.slug]} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Close />
      <Assistant />
    </div>
  );
}
