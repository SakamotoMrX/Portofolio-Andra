// Copyright (C) 2025 Andra (SakamotoMrX)
import Link from "next/link";
import { Close } from "@/components/site";
import data from "@/json/data.json";

export const metadata = { title: "Archive | Andra" };

export default function Page() {
  return (
    <div className="home">
      <section className="top">
        <div className="wrap">
          <h1>Archive</h1>
          <p className="lead">Every project on one list.</p>
        </div>
      </section>
      <div className="wrap">
        <ul className="index">
          {data.Projects.map((p) => (
            <li key={p.slug}>
              <span className="small dim">{p.year}</span>
              <Link href={`/projects/${p.slug}`}>{p.title}</Link>
              <span className="small dim">{p.tech.join(", ")}</span>
              <span className="small out">
                {p.code && (
                  <a className="link" href={p.code} aria-label={`${p.title}, source code`}>
                    Code
                  </a>
                )}
                {p.preview && (
                  <a className="link" href={p.preview} aria-label={`${p.title}, live site`}>
                    Live site
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Close />
    </div>
  );
}
