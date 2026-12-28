import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Inline article graphics. Plain HTML/CSS and inline SVG, so they stay crisp at any size,
 * follow the light/dark theme through the site's colour tokens, and need no image files.
 * Every graphic takes only the data it draws; keep figures sourced in the caption.
 */

const MONO = "var(--font-mono), ui-monospace, monospace";

/* ------------------------------------------------------------------ */
/* Cover art                                                           */
/* ------------------------------------------------------------------ */

export type CoverKind = "compare" | "fineprint" | "updates" | "guide";

function Grid() {
  return (
    <g stroke="var(--line)" strokeWidth="1">
      {[1, 2, 3, 4, 5].map((i) => (
        <line key={`h${i}`} x1="0" x2="800" y1={i * 75} y2={i * 75} />
      ))}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <line key={`v${i}`} y1="0" y2="450" x1={i * 80} x2={i * 80} />
      ))}
    </g>
  );
}

function CompareArt() {
  const cols = [
    { x: 90, name: "VEST", bars: [150, 230, 190], color: "var(--signal)" },
    { x: 330, name: "TOPSTEP", bars: [110, 170, 140], color: "var(--ink)" },
    { x: 570, name: "APEX", bars: [130, 150, 210], color: "var(--ink)" },
  ];
  return (
    <g>
      {cols.map((c) => (
        <g key={c.name}>
          <rect x={c.x} y={70} width={140} height={310} fill="var(--background)" stroke="var(--line)" />
          <rect x={c.x} y={70} width={140} height={6} fill={c.color} />
          <text x={c.x + 16} y={112} fontFamily={MONO} fontSize={18} fill="var(--ink)" letterSpacing="1.5">
            {c.name}
          </text>
          {c.bars.map((w, i) => (
            <g key={i}>
              <rect x={c.x + 16} y={150 + i * 62} width={108} height={14} fill="var(--paper)" stroke="var(--line)" />
              <rect x={c.x + 16} y={150 + i * 62} width={(w / 240) * 108} height={14} fill={c.color} opacity={c.name === "VEST" ? 1 : 0.55} />
              <rect x={c.x + 16} y={176 + i * 62} width={70 - i * 12} height={6} fill="var(--line)" />
            </g>
          ))}
        </g>
      ))}
      <text x={400} y={425} textAnchor="middle" fontFamily={MONO} fontSize={15} fill="var(--sub)" letterSpacing="2">
        RULES · DRAWDOWN · PAYOUTS
      </text>
    </g>
  );
}

function FinePrintArt() {
  return (
    <g>
      <rect x={210} y={40} width={380} height={370} fill="var(--background)" stroke="var(--ink)" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={240} y={80 + i * 38} width={i % 3 === 2 ? 220 : 320} height={i === 3 || i === 6 ? 12 : 8} fill={i === 3 || i === 6 ? "var(--orange)" : "var(--line)"} opacity={i === 3 || i === 6 ? 0.9 : 1} />
      ))}
      <circle cx={560} cy={320} r={62} fill="var(--background)" stroke="var(--signal)" strokeWidth="8" />
      <line x1={604} y1={364} x2={660} y2={420} stroke="var(--signal)" strokeWidth="12" />
      <text x={560} y={330} textAnchor="middle" fontFamily={MONO} fontSize={34} fill="var(--signal)">
        !
      </text>
    </g>
  );
}

function UpdatesArt() {
  const pts = [
    [80, 330],
    [220, 290],
    [360, 300],
    [500, 210],
    [640, 170],
    [730, 110],
  ];
  return (
    <g>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--signal)" strokeWidth="4" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} x2={x} y1={y} y2={380} stroke="var(--line)" strokeDasharray="4 6" />
          <rect x={x - 9} y={y - 9} width={18} height={18} fill={i === pts.length - 1 ? "var(--signal)" : "var(--background)"} stroke="var(--signal)" strokeWidth="3" />
        </g>
      ))}
      <line x1={60} x2={760} y1={380} y2={380} stroke="var(--ink)" strokeWidth="2" />
      <text x={80} y={412} fontFamily={MONO} fontSize={15} fill="var(--sub)" letterSpacing="2">
        PLANS · RULES · PAYOUTS · VERIFICATION
      </text>
    </g>
  );
}

function GuideArt() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={180 + i * 30} y={70 + i * 26} width={380} height={250} fill="var(--background)" stroke="var(--line)" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={270} y={170 + i * 30} width={i === 3 ? 160 : 260} height={8} fill={i === 0 ? "var(--signal)" : "var(--line)"} />
      ))}
    </g>
  );
}

/** Editorial cover used on article cards and at the top of article pages. */
export function ArticleCover({
  kind,
  eyebrow,
  compact = false,
  className,
}: {
  kind: CoverKind;
  eyebrow?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative w-full overflow-hidden bg-paper", className)} style={{ aspectRatio: compact ? "16 / 7" : "16 / 9" }}>
      <svg viewBox="0 0 800 450" className="absolute inset-0 h-full w-full" role="img" aria-label={eyebrow ? `${eyebrow} illustration` : "Article illustration"} preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="450" fill="var(--paper)" />
        <Grid />
        {kind === "compare" && <CompareArt />}
        {kind === "fineprint" && <FinePrintArt />}
        {kind === "updates" && <UpdatesArt />}
        {kind === "guide" && <GuideArt />}
      </svg>
      {eyebrow && !compact && (
        <span className="absolute top-3 left-3 border border-line bg-background px-2 py-1 font-mono text-[11px] tracking-[0.06em] text-ink uppercase">
          {eyebrow}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Drawdown mechanics                                                  */
/* ------------------------------------------------------------------ */

/**
 * Static vs trailing drawdown on the same made-up equity path.
 * The path is illustrative only (labelled as such in the caption); the shapes show the mechanic.
 */
export function DrawdownDiagram() {
  // Illustrative equity path, in chart units.
  const equity = [300, 280, 250, 262, 225, 205, 215, 180, 160, 170, 140, 150];
  const W = 720;
  const H = 320;
  const left = 56;
  const right = 700;
  const top = 30;
  const bottom = 270;
  const x = (i: number) => left + (i * (right - left)) / (equity.length - 1);
  const y = (v: number) => top + ((320 - v) / 220) * (bottom - top);
  const path = equity.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  // Trailing floor: follows the highest end-of-step equity, offset by 60 units, never moves down.
  let peak = equity[0];
  const trail = equity.map((v) => {
    peak = Math.max(peak, v);
    return peak - 60;
  });
  const trailPath = trail.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const staticFloor = equity[0] - 60;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Diagram comparing a static drawdown floor that never moves with a trailing drawdown floor that rises as the balance grows">
      {[100, 160, 220, 280].map((v) => (
        <line key={v} x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeDasharray="2 6" />
      ))}
      <line x1={left} x2={right} y1={bottom} y2={bottom} stroke="var(--ink)" />
      <line x1={left} x2={left} y1={top} y2={bottom} stroke="var(--ink)" />

      <line x1={left} x2={right} y1={y(staticFloor)} y2={y(staticFloor)} stroke="var(--green)" strokeWidth="3" />
      <path d={trailPath} fill="none" stroke="var(--orange)" strokeWidth="3" strokeDasharray="8 5" />
      <path d={path} fill="none" stroke="var(--signal)" strokeWidth="3.5" />
      {equity.map((v, i) => (
        <rect key={i} x={x(i) - 3.5} y={y(v) - 3.5} width={7} height={7} fill="var(--background)" stroke="var(--signal)" strokeWidth="2" />
      ))}

      <text x={right - 4} y={y(staticFloor) + 18} textAnchor="end" fontFamily={MONO} fontSize={13} fill="var(--green)">
        STATIC FLOOR: FIXED AT START
      </text>
      <text x={x(7)} y={y(trail[7]) - 10} fontFamily={MONO} fontSize={13} fill="var(--orange)">
        TRAILING FLOOR: RISES, NEVER FALLS
      </text>
      <text x={x(1)} y={y(equity[1]) - 12} fontFamily={MONO} fontSize={13} fill="var(--signal)">
        ACCOUNT EQUITY
      </text>
      <text x={left} y={H - 16} fontFamily={MONO} fontSize={12} fill="var(--sub)">
        START
      </text>
      <text x={right} y={H - 16} textAnchor="end" fontFamily={MONO} fontSize={12} fill="var(--sub)">
        TIME →
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Consistency rule                                                    */
/* ------------------------------------------------------------------ */

/** Shows how one big day forces extra profit under a consistency percentage. */
export function ConsistencyDiagram({
  bestDay = 2000,
  limitPct = 40,
  firm = "Topstep Consistency path",
}: {
  bestDay?: number;
  limitPct?: number;
  firm?: string;
}) {
  const needed = bestDay / (limitPct / 100);
  const days = [bestDay, 900, 800, 700];
  const max = needed;
  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
      <div className="space-y-3">
        {days.map((d, i) => (
          <div key={i} className="grid grid-cols-[64px_1fr_72px] items-center gap-3">
            <span className="font-mono text-[12px] text-sub uppercase">Day {i + 1}</span>
            <div className="h-6 border border-line bg-paper">
              <div className={cn("h-full", i === 0 ? "bg-orange" : "bg-signal")} style={{ width: `${(d / max) * 100}%` }} />
            </div>
            <span className="text-right font-mono text-[13px] text-ink tabular-nums">${d.toLocaleString("en-US")}</span>
          </div>
        ))}
        <div className="grid grid-cols-[64px_1fr_72px] items-center gap-3 border-t border-line pt-3">
          <span className="font-mono text-[12px] text-sub uppercase">Total</span>
          <div className="relative h-6 border border-line">
            <div className="h-full bg-green" style={{ width: `${(days.reduce((a, b) => a + b, 0) / max) * 100}%` }} />
          </div>
          <span className="text-right font-mono text-[13px] text-ink tabular-nums">
            ${days.reduce((a, b) => a + b, 0).toLocaleString("en-US")}
          </span>
        </div>
      </div>
      <div className="border border-line bg-paper p-4 font-mono text-[13px] leading-relaxed text-ink">
        <p className="meta">{firm}</p>
        <p className="mt-3">Best day ÷ {limitPct}% = profit needed</p>
        <p className="mt-1 text-[22px] text-ink tabular-nums">
          ${bestDay.toLocaleString("en-US")} ÷ {limitPct / 100} = <span className="text-signal">${needed.toLocaleString("en-US")}</span>
        </p>
        <p className="mt-3 text-sub">Example numbers to show the maths, not a result.</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step flows and timelines                                            */
/* ------------------------------------------------------------------ */

export function StepFlow({ steps }: { steps: { title: string; body: ReactNode; note?: string }[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))] md:gap-0">
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-3 border border-line bg-background p-4 md:flex-col md:border-r-0 md:last:border-r">
          <div className="flex items-center gap-2">
            <span className="grid size-8 shrink-0 place-items-center bg-ink font-mono text-[13px] text-background">{i + 1}</span>
            {i < steps.length - 1 && <span className="hidden font-mono text-signal md:inline" aria-hidden="true">→</span>}
          </div>
          <div>
            <p className="font-medium text-ink">{s.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-sub">{s.body}</p>
            {s.note && <p className="mt-2 font-mono text-[11px] text-signal uppercase">{s.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Timeline({ items }: { items: { date: string; title: string; body: ReactNode; tone?: "rule" | "payout" | "offer" }[] }) {
  const color = { rule: "bg-signal", payout: "bg-green", offer: "bg-orange" } as const;
  return (
    <ol className="relative ml-2 border-l border-line">
      {items.map((it) => (
        <li key={it.date + it.title} className="relative pb-6 pl-6 last:pb-0">
          <span className={cn("absolute top-1.5 -left-[6px] size-[11px] border-2 border-background", color[it.tone ?? "rule"])} aria-hidden="true" />
          <p className="font-mono text-[12px] tracking-[0.04em] text-sub uppercase">{it.date}</p>
          <p className="mt-1 font-medium text-ink">{it.title}</p>
          <div className="mt-1 text-sm leading-relaxed text-sub">{it.body}</div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Horizontal bar comparison                                           */
/* ------------------------------------------------------------------ */

export function BarCompare({
  rows,
  unit = "",
  max,
}: {
  rows: { label: string; value: number; display: string; highlight?: boolean }[];
  unit?: string;
  max?: number;
}) {
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[minmax(0,150px)_1fr_auto] items-center gap-3 sm:grid-cols-[minmax(0,220px)_1fr_auto]">
          <span className="truncate text-sm text-ink">{r.label}</span>
          <div className="h-5 border border-line bg-paper">
            <div className={cn("h-full", r.highlight ? "bg-signal" : "bg-ink/60")} style={{ width: `${Math.max(2, (r.value / top) * 100)}%` }} />
          </div>
          <span className="font-mono text-[13px] text-ink tabular-nums">
            {r.display}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}
