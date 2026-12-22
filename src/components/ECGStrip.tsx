import { useMemo } from "react";

export interface ECGParams {
  rateBpm: number;
  prMs: number;
  qrsMs: number;
  paperSpeedMmS: number;
  gainMmMv: number;
  beats: number;
}

const DEFAULT: ECGParams = {
  rateBpm: 72,
  prMs: 160,
  qrsMs: 90,
  paperSpeedMmS: 25,
  gainMmMv: 10,
  beats: 7,
};

const PX_PER_MM = 4;

export default function ECGStrip({ params = DEFAULT }: { params?: ECGParams }) {
  const { path, width, height } = useMemo(() => buildStrip(params), [params]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="auto"
      role="img"
      aria-label="Lead II rhythm strip, paper speed 25 millimetres per second"
      style={{ background: "#fff", border: "1px solid #ccc", display: "block" }}
    >
      <rect width={width} height={height} fill="#fff" />
      {grid(width, height)}
      <path d={path} fill="none" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function buildStrip(p: ECGParams) {
  const msPerMm = 1000 / p.paperSpeedMmS;
  const mvPerMm = 1 / p.gainMmMv;
  const rrMs = 60000 / p.rateBpm;
  const totalMs = rrMs * p.beats + 200;
  const totalMm = totalMs / msPerMm;
  const heightMm = 40;

  const width = Math.round(totalMm * PX_PER_MM);
  const height = Math.round(heightMm * PX_PER_MM);
  const baseline = height / 2;

  const points: string[] = [];
  const stepMs = 2;

  for (let t = 0; t <= totalMs; t += stepMs) {
    const tInBeat = (t + 100) % rrMs;
    const v = voltageAt(tInBeat, p);
    const x = (t / msPerMm) * PX_PER_MM;
    const y = baseline - (v / mvPerMm) * PX_PER_MM;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return { path: `M ${points.join(" L ")}`, width, height };
}

function voltageAt(tMs: number, p: ECGParams): number {
  const pDuration = 100;
  const qrsStart = p.prMs;
  const qrsEnd = qrsStart + p.qrsMs;
  const tStart = qrsEnd + 40;
  const tEnd = tStart + 180;

  if (tMs >= 0 && tMs < pDuration) {
    const phase = (tMs / pDuration) * Math.PI;
    return 0.18 * Math.sin(phase);
  }
  if (tMs >= pDuration && tMs < qrsStart) return 0;
  if (tMs >= qrsStart && tMs < qrsEnd) {
    const rel = (tMs - qrsStart) / p.qrsMs;
    if (rel < 0.15) return -0.1 * Math.sin((rel / 0.15) * Math.PI);
    if (rel < 0.55) return 1.2 * Math.sin(((rel - 0.15) / 0.4) * Math.PI);
    return -0.25 * Math.sin(((rel - 0.55) / 0.45) * Math.PI);
  }
  if (tMs >= qrsEnd && tMs < tStart) return 0;
  if (tMs >= tStart && tMs < tEnd) {
    const rel = (tMs - tStart) / (tEnd - tStart);
    const peak = 0.35;
    if (rel < peak) return 0.32 * Math.sin((rel / peak) * (Math.PI / 2));
    return 0.32 * Math.cos(((rel - peak) / (1 - peak)) * (Math.PI / 2));
  }
  return 0;
}

function grid(width: number, height: number) {
  const lines = [];
  const small = PX_PER_MM;
  const large = small * 5;
  for (let x = 0; x <= width; x += small) {
    const isLarge = x % large === 0;
    lines.push(<line key={`v${x}`} x1={x} y1={0} x2={x} y2={height} stroke={isLarge ? "#f4a8a8" : "#f8d0d0"} strokeWidth={isLarge ? 0.8 : 0.4} />);
  }
  for (let y = 0; y <= height; y += small) {
    const isLarge = y % large === 0;
    lines.push(<line key={`h${y}`} x1={0} y1={y} x2={width} y2={y} stroke={isLarge ? "#f4a8a8" : "#f8d0d0"} strokeWidth={isLarge ? 0.8 : 0.4} />);
  }
  return lines;
}
