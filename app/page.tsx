"use client";

import { useState, FormEvent } from "react";
import type { FireworksShow } from "@/data/fireworks";
import Seal250 from "./Seal250";

type Result = FireworksShow & { distanceMiles: number };
type ZipLoc = { zip: string; city: string; state: string };

const crowdClass: Record<string, string> = {
  Low: "crowd-low",
  Moderate: "crowd-moderate",
  High: "crowd-high",
  "Very High": "crowd-veryhigh",
  Extreme: "crowd-extreme",
};

function directionsUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
}

const RADIUS_OPTIONS = [
  { label: "Within 25 mi", value: 25 },
  { label: "Within 50 mi", value: 50 },
  { label: "Within 100 mi", value: 100 },
  { label: "Within 250 mi", value: 250 },
  { label: "Any distance", value: 0 },
];

export default function Home() {
  const [zip, setZip] = useState("");
  const [radius, setRadius] = useState(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loc, setLoc] = useState<ZipLoc | null>(null);
  const [results, setResults] = useState<Result[] | null>(null);

  async function search(e: FormEvent) {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip.trim())) {
      setError("Please enter a valid 5-digit US ZIP code.");
      return;
    }
    setLoading(true);
    setError(null);
    setResults(null);
    setLoc(null);
    try {
      const res = await fetch(`/api/search?zip=${zip.trim()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        setLoc(data.location);
        setResults(data.results);
      }
    } catch {
      setError("Network error — please try again.");
    } finally {
      setLoading(false);
    }
  }

  const visible =
    results && radius > 0
      ? results.filter((r) => r.distanceMiles <= radius)
      : results;
  const nearest = results && results.length > 0 ? results[0] : null;
  const filteredOut =
    results !== null && visible !== null && visible.length === 0;

  return (
    <main className="wrap">
      <header className="hero">
        <div className="emblem-wrap">
          <Seal250 />
        </div>

        <div className="anniversary">
          <span className="stars">★★★</span>
          <span>AMERICA&apos;S 250<sup>TH</sup> BIRTHDAY</span>
          <span className="stars">★★★</span>
        </div>

        <h1>USA July 4th Fireworks Finder</h1>
        <ul className="points">
          <li>📍 Enter your ZIP to find fireworks near you</li>
          <li>🧭 Get the exact location + Google directions</li>
          <li>🏆 See crowd levels and the top 3 spots to watch</li>
        </ul>
      </header>

      <form onSubmit={search}>
        <input
          type="text"
          inputMode="numeric"
          maxLength={5}
          placeholder="Enter ZIP code"
          value={zip}
          onChange={(e) => setZip(e.target.value.replace(/[^\d]/g, ""))}
          aria-label="ZIP code"
        />
        <select
          className="radius"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          aria-label="Search radius"
        >
          {RADIUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <button type="submit" disabled={loading}>
          {loading ? "Searching…" : "Find Fireworks"}
        </button>
      </form>
      <p className="hint">Try 10001, 90210, 60611, 20565, or 75001</p>

      {error && <p className="error">{error}</p>}

      {loading && (
        <>
          <div className="skeleton" />
          <div className="skeleton" />
        </>
      )}

      {loc && visible && visible.length > 0 && (
        <p className="loc">
          {visible.length} show{visible.length > 1 ? "s" : ""}{" "}
          {radius > 0 ? `within ${radius} mi of ` : "nearest "}
          <b>
            {loc.city}, {loc.state} {loc.zip}
          </b>
        </p>
      )}

      {filteredOut && nearest && (
        <div className="loc noresults">
          <p>
            No shows within <b>{radius} miles</b> of {loc?.city}, {loc?.state}.
          </p>
          <p className="noresults-sub">
            The closest show is <b>{nearest.name}</b> at{" "}
            <b>{nearest.distanceMiles} mi</b> — widen the radius to see it.
          </p>
          <button
            type="button"
            className="widen"
            onClick={() => setRadius(0)}
          >
            Show nearest anyway →
          </button>
        </div>
      )}

      {visible?.map((show, i) => (
        <article key={show.id} className={`card ${i === 0 ? "nearest" : ""}`}>
          {i === 0 && <span className="badge">★ Closest to you</span>}

          <div className="card-top">
            <div>
              <h2>{show.name}</h2>
              <div className="where">
                {show.venue} · {show.city}, {show.state}
              </div>
            </div>
            <div className="dist">
              <div className="n">{show.distanceMiles}</div>
              <div className="u">miles away</div>
            </div>
          </div>

          <div className="meta">
            <span className="chip">
              <span className="k">Starts</span>
              {show.startTime}
            </span>
            <span className="chip">
              <span className="k">Crowd</span>
              <span className={crowdClass[show.crowdLevel]}>
                {show.crowdLevel}
              </span>
            </span>
            <span className="chip">
              <span className="k">Last year</span>
              {show.lastYearAttendance}
            </span>
          </div>

          <p className="desc">{show.description}</p>

          <div className="tips">
            <div className="tip">
              <b>Arrive by:</b> {show.arriveBy}
            </div>
            <div className="tip">
              <b>Parking:</b> {show.parkingTip}
            </div>
            <div className="tip">
              <b>Transit:</b> {show.transitTip}
            </div>
          </div>

          <div className="spots-title">
            🏆 Top 3 spots for the best experience
          </div>
          {show.topSpots.map((spot) => (
            <div key={spot.rank} className="spot">
              <div className={`rank rank-${spot.rank}`}>{spot.rank}</div>
              <div className="spot-body">
                <div className="spot-name">{spot.name}</div>
                <div className="spot-why">{spot.why}</div>
              </div>
              <a
                className="spot-link"
                href={directionsUrl(spot.lat, spot.lng)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions →
              </a>
            </div>
          ))}

          <div className="actions">
            <a
              className="btn-dir"
              href={directionsUrl(show.lat, show.lng)}
              target="_blank"
              rel="noopener noreferrer"
            >
              🧭 Google Directions to {show.city} show
            </a>
          </div>
        </article>
      ))}

      {results && results.length === 0 && (
        <p className="error">No shows found. Try another ZIP.</p>
      )}

      <footer className="footer">
        Times, locations, and crowd figures are estimates based on prior years —
        always confirm with the official organizer before you go. 🎆
        <br />
        Have a safe and happy Independence Day!
      </footer>
    </main>
  );
}
