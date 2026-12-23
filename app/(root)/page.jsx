// Copyright (C) 2025 Andra (SakamotoMrX)
"use client";
import { useEffect } from "react";
import Link from "next/link";

import Assistant from "@/components/Assistant";
import Route from "@/components/home";
import yard from "@/components/yard.mjs";
import { tools } from "@/data/site.mjs";
import { Bay, Box, Close, MAIL, Shot, bySlug, projects, useStatus } from "@/components/site";

// 16 Docker + 12 Bash + 6 TKJ modules, as listed on the three course sites
const MODULES = 34;

// one of each kind: a company site, a booking system, an app and a tool
const PICKED = ["kbn", "gedung", "nur-quran", "ascii"].map((s) => bySlug[s]).filter(Boolean);

// how they stand on the quay: two on top beside the words, clients in the middle, the courses at the bottom
const TOP = bySlug["nur-quran"];
const HANGING = bySlug.ascii;
const REST = ["kbn", "nexotech", "gedung", "docker", "bash", "tkj"].map((s) => bySlug[s]).filter(Boolean);

export default function Page() {
  const { status, done, online } = useStatus();
  useEffect(() => yard(document.querySelector(".home")), []);
  return (
    <div className="home">
      <section className="hero">
        <div className="wrap">
          <i className="trolley" aria-hidden="true" />
          <h1>
            <span>Junior DevOps,</span> <span>ready to intern.</span>
          </h1>
          <div className="stack">
            <div className="intro">
              <p>
                I&apos;m Andra, 15, a vocational student in Bogor. I have shipped {projects.length} live websites and keep them running with Linux, Docker and <span className="nb">CI/CD</span>.
              </p>
              <div className="actions">
                <a className="btn" href={MAIL}>
                  Email Andra
                </a>
                <Link className="btn quiet" href="/projects">
                  See the work
                </Link>
              </div>
            </div>
            <Box p={TOP} s={status[TOP.slug]} i={6} />
            <div className="hanging">
              <i className="cables" aria-hidden="true" />
              <Box p={HANGING} s={status[HANGING.slug]} />
            </div>
            {/* the bottom row is set down first */}
            {REST.map((p, i) => (
              <Box key={p.slug} p={p} s={status[p.slug]} i={(i + 3) % 6} />
            ))}
          </div>
        </div>
        <p className="quay small">
          <span className="wrap">
            <span aria-live={done ? "polite" : "off"}>{online}</span>
            <span>Every container is a site I shipped. Your browser is checking each one as you read this.</span>
          </span>
        </p>
        <canvas className="water" aria-hidden="true" />
      </section>

      <section id="work">
        <div className="split head wrap">
          <h2>Selected work</h2>
          <p>
            {projects.length} sites shipped in {projects[0].year}: company sites, a booking system, a Quran reader and three courses I wrote, {MODULES} modules in all.
          </p>
        </div>
        <div className="bays">
          {PICKED.map((p) => (
            <Bay key={p.slug} p={p} s={status[p.slug]} />
          ))}
        </div>
        <div className="wrap">
          <Link className="btn all" href="/projects">
            See all {projects.length} sites
          </Link>
        </div>
      </section>

      <section id="skills" className="band">
        <div className="wrap">
          <div className="split head">
            <h2>What I work with</h2>
            <p>How a change travels: from my laptop to a live site, and then onto a dashboard.</p>
          </div>
          <Route />
          <div className="lists">
            {tools.map(([title, items]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {items.map(([name, note]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span className="small dim">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certificates" className="wrap">
        <div className="split head">
          <h2>Certified, and you can check</h2>
          <p>Two courses finished so far, one on Linux servers and one on cloud computing.</p>
        </div>
        <div className="grid certs">
          <figure>
            <Shot src="/image/certs/btech-linux-sysadmin.jpg" alt="Certificate of achievement for Andra Hijati, Linux System Administration, Btech Academy" w={2000} h={1413} sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>
              <h3>Linux System Administration</h3>
              <p>Btech Academy, certificate C01001-00000-46787</p>
            </figcaption>
          </figure>
          <figure>
            <Shot src="/image/certs/ibm-cloud-fundamentals.jpg" alt="IBM SkillsBuild certificate for Andra Hijati Nugroho, Cloud Computing Fundamentals" w={1650} h={1275} sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>
              <h3>Cloud Computing Fundamentals</h3>
              <p>
                IBM SkillsBuild, issued 30 September 2026.{" "}
                <a className="link" href="https://www.credly.com/badges/28adb695-2c73-40e3-9d81-4533712f8fd0" target="_blank" rel="noopener noreferrer">
                  Verify on Credly
                </a>
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="about" className="about wrap">
        <Shot src="/image/hero.jpg" alt="Andra in a white shirt among rubber trees" w={1024} h={702} sizes="(max-width: 760px) 100vw, 58vw" />
        <div>
          <h2>About Andra</h2>
          <p className="lead">I study at a vocational high school in Bogor and build websites for local businesses outside class. I like the part after launch most: the server, the pipeline, the dashboards that say it is still up.</p>
          <div className="bench">
            <Shot src="/image/education-3.jpg" alt="Arduino board wired with jumper cables next to a laptop" w={1024} h={576} sizes="(max-width: 760px) 40vw, 16vw" />
            <p>Electronics on the side: Arduino boards, usually wired up right next to the terminal.</p>
          </div>
        </div>
      </section>

      <Close />
      <Assistant />
    </div>
  );
}
