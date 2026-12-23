// Copyright (C) 2025 Andra (SakamotoMrX)
// the three routes a change takes, drawn on the home page

// shortcut: the routes are drawn from the skills list, not from Andra's real rack; confirm the stops with him.
const ROUTES = [
  ["Ship", ["Laptop", "GitHub", "GitHub Actions", "Vercel"]],
  ["Run", ["Laptop", "Linux VM host", "Docker", "Web app, nginx"]],
  ["Watch", ["Docker", "Prometheus", "Grafana"]],
];

export default function Route() {
  return (
    <div className="routes">
      {ROUTES.map(([what, stops]) => (
        <div className="route" key={what}>
          <h3>{what}</h3>
          <div data-stops={stops.length} style={{ "--n": stops.length }}>
            <div className="track" aria-hidden="true">
              <i className="load" />
            </div>
            <ol>
              {stops.map((stop, i) => (
                <li key={stop} style={{ "--i": i }}>{stop}</li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
}
