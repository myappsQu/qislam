interface AyahNumberFrameProps {
  number: number;
}

export default function AyahNumberFrame({ number }: AyahNumberFrameProps) {
  return (
    <span
      className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center"
      aria-label={`Ayat ${number}`}
    >
      <svg
        viewBox="0 0 40 40"
        className="h-9 w-9"
        style={{ color: "var(--accent)" }}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          rx="2"
          transform="rotate(45 20 20)"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>
      <span
        style={{ color: "var(--text-primary)" }}
        className="absolute text-[11px] font-semibold"
      >
        {number}
      </span>
    </span>
  );
}
