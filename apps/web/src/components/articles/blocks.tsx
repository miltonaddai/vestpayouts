import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Turn a heading into a stable anchor id, e.g. "Which pays out faster?" -> "which-pays-out-faster". */
export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Section heading with an anchor, so the table of contents can link to it. */
export function H2({ children, id }: { children: string; id?: string }) {
  return (
    <h2 id={id ?? headingId(children)} className="scroll-mt-28">
      {children}
    </h2>
  );
}

export function H3({ children, id }: { children: string; id?: string }) {
  return (
    <h3 id={id ?? headingId(children)} className="scroll-mt-28">
      {children}
    </h3>
  );
}

/** Summary box placed near the top of an article. */
export function KeyTakeaways({ items, title = "Key takeaways" }: { items: ReactNode[]; title?: string }) {
  return (
    <aside className="not-prose my-8 border border-line">
      <p className="meta border-b border-line bg-paper px-5 py-2.5 text-ink">{title}</p>
      <ul className="divide-y divide-line">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 px-5 py-3 text-[15px] leading-relaxed text-ink">
            <span className="font-mono text-[12px] leading-[1.8] text-signal" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

type CalloutTone = "miss" | "info" | "warning" | "update";

const TONE: Record<CalloutTone, { box: string; label: string; defaultTitle: string }> = {
  miss: { box: "border-orange bg-orange-soft", label: "text-orange", defaultTitle: "What traders might miss" },
  warning: { box: "border-coral bg-red-soft", label: "text-coral", defaultTitle: "Watch out" },
  info: { box: "border-signal bg-blue-soft", label: "text-signal", defaultTitle: "Good to know" },
  update: { box: "border-green bg-green-soft", label: "text-green", defaultTitle: "Update" },
};

/** Highlighted note. The "miss" tone is the default "What traders might miss" box. */
export function Callout({
  tone = "miss",
  title,
  children,
}: {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
}) {
  const t = TONE[tone];
  return (
    <aside className={cn("not-prose my-8 border-l-4 border px-5 py-4", t.box)}>
      <p className={cn("meta", t.label)}>{title ?? t.defaultTitle}</p>
      <div className="mt-2 space-y-2 text-[15px] leading-relaxed text-ink [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </aside>
  );
}

/** Row of headline numbers. Only use verified figures, with the source in `note`. */
export function StatCards({ stats }: { stats: { value: string; label: string; note?: string }[] }) {
  return (
    <dl
      className={cn(
        "not-prose my-8 grid gap-px border border-line bg-line",
        stats.length === 2 ? "sm:grid-cols-2" : stats.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3",
      )}
    >
      {stats.map((s) => (
        <div key={s.label} className="bg-background px-5 py-4">
          <dd className="font-mono text-[26px] leading-none font-medium tracking-[-0.02em] text-ink tabular-nums">
            {s.value}
          </dd>
          <dt className="mt-2 text-sm text-ink">{s.label}</dt>
          {s.note && <p className="mt-1 font-mono text-[11px] text-sub">{s.note}</p>}
        </div>
      ))}
    </dl>
  );
}

/** Framed inline graphic with a numbered caption. */
export function Figure({
  children,
  caption,
  label,
  className,
}: {
  children: ReactNode;
  caption: ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <figure className={cn("not-prose my-8 border border-line", className)}>
      {label && <p className="meta border-b border-line bg-paper px-4 py-2">{label}</p>}
      <div className="bg-background p-3 sm:p-5">{children}</div>
      <figcaption className="border-t border-line px-4 py-2.5 font-mono text-[12px] leading-relaxed text-sub">
        {caption}
      </figcaption>
    </figure>
  );
}

/** Scrollable comparison table matching the site's prose tables. */
export function DataTable({
  head,
  rows,
  highlightColumn,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  /** Index of a column to tint, e.g. the Vest column. */
  highlightColumn?: number;
}) {
  return (
    <div className="prose-table not-prose my-6 max-w-full overflow-x-auto border border-line">
      <table className="w-full border-collapse text-left text-[15px]">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th
                key={i}
                className={cn(
                  "border-b border-line bg-paper px-4 py-3 font-mono text-[12px] font-medium tracking-[0.06em] whitespace-nowrap text-sub uppercase",
                  i === highlightColumn && "text-signal",
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="transition-colors hover:bg-paper">
              {r.map((c, ci) => (
                <td
                  key={ci}
                  className={cn(
                    "border-b border-line px-4 py-3 align-top text-ink tabular-nums",
                    ci === 0 && "font-medium",
                    ci === highlightColumn && "bg-blue-soft/60",
                  )}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Dated source list at the end of an article. */
export function Sources({ checked, items }: { checked: string; items: { label: string; href: string }[] }) {
  return (
    <section className="not-prose mt-12 border-t border-line pt-6" aria-labelledby="sources">
      <h2 id="sources" className="meta text-ink">
        Sources · checked {checked}
      </h2>
      <ul className="mt-3 space-y-1.5 text-sm">
        {items.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener nofollow" className="text-sub underline underline-offset-4 hover:text-ink">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13px] leading-relaxed text-sub">
        Prop firm rules, prices and offers change often. Confirm the current terms on the firm&apos;s own site before you buy.
      </p>
    </section>
  );
}
