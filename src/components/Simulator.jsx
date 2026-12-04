"use client";
import { useState } from "react";

// Simplified model from my commit notes: recording used a fixed 3.4 Mbps and
// the gate blocked anyone under 2 Mbps. Now capture uses 60% of the measured
// uplink (never above 3.4) and the gate is derived from the encoder floors.
const FIXED = 3.4;
const SHARE = 0.6;
const OLD_GATE = 2;
const NEW_GATE = 1.08;

function model(up, mins, fitted) {
  const rate = fitted ? Math.min(FIXED, SHARE * up) : FIXED;
  const backlogMb = Math.max(0, rate - up) * mins * 60;
  return {
    allowed: up >= (fitted ? NEW_GATE : OLD_GATE),
    mb: backlogMb / 8,
    wait: backlogMb / up / 60,
  };
}

const fmtWait = (m) => (m < 1 ? "none" : `${Math.round(m)} min`);

function Row({ name, r, max }) {
  return (
    <div className="simrow">
      <div className="simhead">
        <span>{name}</span>
        <span className="simval">
          {r.allowed ? fmtWait(r.wait) : "blocked"}
        </span>
      </div>
      <div className="track" aria-hidden="true">
        <div
          className={`fill${r.allowed ? "" : " off"}`}
          style={{ width: r.allowed ? `${Math.min(100, (r.wait / max) * 100)}%` : "100%" }}
        />
      </div>
      <p className="simnote">
        {r.allowed
          ? r.mb > 1
            ? `${Math.round(r.mb)} MB still uploading after submit`
            : "Upload keeps pace with recording"
          : "Connection check turns the candidate away"}
      </p>
    </div>
  );
}

export default function Simulator() {
  const [up, setUp] = useState(2);
  const [mins, setMins] = useState(60);
  const before = model(up, mins, false);
  const after = model(up, mins, true);
  const max = Math.max(45, before.wait);

  return (
    <div className="sim">
      <p className="eyebrow">Try it: the recording fix</p>
      <h2 className="simtitle">How long does a candidate wait after pressing Submit?</h2>

      <label className="ctl" htmlFor="up">
        <span>Upload speed</span>
        <output htmlFor="up">{up.toFixed(1)} Mbps</output>
      </label>
      <input id="up" type="range" min="0.5" max="10" step="0.1" value={up}
        onChange={(e) => setUp(+e.target.value)} />

      <label className="ctl" htmlFor="mins">
        <span>Session length</span>
        <output htmlFor="mins">{mins} min</output>
      </label>
      <input id="mins" type="range" min="15" max="90" step="5" value={mins}
        onChange={(e) => setMins(+e.target.value)} />

      <Row name="Before: fixed 3.4 Mbps" r={before} max={max} />
      <Row name="After: fitted to the uplink" r={after} max={max} />

      <p className="fine">
        A simplified model of the real change, using the numbers from my commit notes.
      </p>
    </div>
  );
}
