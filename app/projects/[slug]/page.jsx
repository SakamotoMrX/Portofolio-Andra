// Copyright (C) 2025 Andra (SakamotoMrX)
import Link from "next/link";
import { notFound } from "next/navigation";
import { Close, Shot } from "@/components/site";
import { paint } from "@/data/paint.mjs";
import data from "@/json/data.json";

export function generateStaticParams() {
  return data.Projects.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = data.Projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <div className="home">
      <section className="top side" style={paint(p.slug)}>
        <div className="wrap">
          <Link className="link small" href="/projects">
            All work
          </Link>
          <h1>{p.title}</h1>
          {p.desc.map((d) => (
            <p className="lead" key={d}>
              {d}
            </p>
          ))}
          <p className="small">
            {p.year}. {p.tech.join(", ")}
          </p>
          <div className="actions">
            {p.preview && (
              <a className="btn paint" href={p.preview} target="_blank" rel="noopener noreferrer">
                Open the live site
              </a>
            )}
            {p.code && (
              <a className="btn quiet" href={p.code} target="_blank" rel="noopener noreferrer">
                Source code
              </a>
            )}
          </div>
        </div>
      </section>
      <div className="shots wrap">
        {p.images.map((src, i) => (
          <Shot key={src} src={src} alt={`${p.title}, picture ${i + 1}`} w={1920} h={1200} sizes="100vw" priority={i === 0} />
        ))}
      </div>
      <Close />
    </div>
  );
}
