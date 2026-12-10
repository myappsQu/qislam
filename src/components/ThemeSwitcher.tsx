"use client";

import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTheme, type ThemeMode } from "@/store/readerSlice";

const THEME_OPTIONS: { id: ThemeMode; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "sepia", label: "Sepia" },
  { id: "dark", label: "Dark" },
];

export default function ThemeSwitcher() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.reader.theme);

  return (
    <div
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
      className="flex items-center gap-0.5 rounded-lg border p-0.5"
      role="group"
      aria-label="Pilih tema"
    >
      {THEME_OPTIONS.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => dispatch(setTheme(opt.id))}
            aria-label={`Tema ${opt.label}`}
            aria-pressed={active}
            style={
              active
                ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                : { color: "var(--text-muted)" }
            }
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition"
          >
            {opt.id === "light" && <Sun className="h-3 w-3" />}
            {opt.id === "dark" && <Moon className="h-3 w-3" />}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
