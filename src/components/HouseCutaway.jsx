import { useState } from 'react';
import { Link } from 'react-router-dom';
import { rooms } from '../data/services';

// Layout of each room inside the 560x440 drawing.
const geo = {
  bathroom: { x: 60, y: 150, w: 220, h: 125 },
  bedroom: { x: 280, y: 150, w: 220, h: 125 },
  kitchen: { x: 60, y: 275, w: 220, h: 125 },
  utility: { x: 280, y: 275, w: 220, h: 125 },
};

export default function HouseCutaway() {
  const [active, setActive] = useState('kitchen');
  const room = rooms.find((r) => r.id === active);

  return (
    <div className="cutaway">
      <figure className="cutaway-fig">
      <svg viewBox="0 0 560 430" role="group" aria-label="Cutaway of a house. Choose a room to see common jobs.">
        {/* shell */}
        <polygon points="40,150 280,22 520,150" className="shell" />
        <rect x="60" y="150" width="440" height="250" className="shell" />
        <line x1="20" y1="400" x2="540" y2="400" className="ground" />

        {/* rooms: each is a keyboard-reachable button */}
        {rooms.map((r) => {
          const g = geo[r.id];
          const on = r.id === active;
          return (
            <g
              key={r.id}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${r.name}, show common jobs`}
              className={`room ${on ? 'is-active' : ''}`}
              onClick={() => setActive(r.id)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setActive(r.id))}
            >
              <rect x={g.x} y={g.y} width={g.w} height={g.h} className="room-box" />
              <text x={g.x + 36} y={g.y + 24} className="room-name">{r.name}</text>
            </g>
          );
        })}

        {/* plumbing runs (pipe blue) */}
        <g className="pipes" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path pathLength="1" className="draw d1" d="M76 400 V196 H230" />
          <path pathLength="1" className="draw d2" d="M76 330 H222" />
          <path pathLength="1" className="draw d3" d="M300 372 H360 V340 H452" />
        </g>
        <g className="nodes-pipe">
          <circle cx="230" cy="196" r="6" /><circle cx="222" cy="330" r="6" /><circle cx="452" cy="340" r="6" />
        </g>

        {/* electrical runs (wire yellow) */}
        <g className="wires" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path pathLength="1" className="draw d2" d="M470 400 V204 H330" />
          <path pathLength="1" className="draw d3" d="M470 300 H420" />
          <path pathLength="1" className="draw d1" d="M470 246 H300" />
        </g>
        <g className="nodes-wire">
          <circle cx="330" cy="204" r="6" /><circle cx="300" cy="246" r="6" />
          <rect x="396" y="296" width="24" height="32" rx="2" />
        </g>
      </svg>
      <figcaption className="cutaway-hint">Select a room to see common jobs.</figcaption>
      </figure>

      <div className="cutaway-panel" aria-live="polite">
        <h2>{room.name}</h2>
        <p className="cutaway-lead">Common jobs here. Choose one to start a request.</p>
        <ul>
          {room.jobs.map((j) => (
            <li key={j.label}>
              <Link to={`/request?service=${j.trade}:${j.job}`}>
                <span className={`dot dot-${j.trade === 'plumbing' ? 'pipe' : 'wire'}`} aria-hidden="true" />
                <span className="job-label">{j.label}</span>
                <span className="job-trade">{j.trade === 'plumbing' ? 'Plumbing' : 'Electrical'}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/request" className="text-link">Something else? Describe the problem</Link>
      </div>
    </div>
  );
}
