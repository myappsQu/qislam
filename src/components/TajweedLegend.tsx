import { TAJWEED_LEGEND } from "@/lib/tajweed-parser";

export default function TajweedLegend() {
  return (
    <div
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-subtle)",
      }}
      className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border px-4 py-2.5 text-[11px]"
    >
      <span style={{ color: "var(--text-muted)" }} className="font-semibold">
        Legenda Tajwid:
      </span>
      {TAJWEED_LEGEND.map((item) => (
        <span
          key={item.label}
          style={{ color: "var(--text-primary)" }}
          className="inline-flex items-center gap-1.5"
        >
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          {item.label}
        </span>
      ))}
    </div>
  );
}
