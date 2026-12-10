"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

type ZakatTab = "profesi" | "maal" | "fitrah";

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));
}

export default function ZakatClient() {
  const [tab, setTab] = useState<ZakatTab>("profesi");
  const [goldPricePerGram, setGoldPricePerGram] = useState("1500000");

  // Profesi
  const [monthlyIncome, setMonthlyIncome] = useState("10000000");
  const [otherIncome, setOtherIncome] = useState("0");

  // Maal
  const [savings, setSavings] = useState("150000000");
  const [debt, setDebt] = useState("0");

  // Fitrah
  const [peopleCount, setPeopleCount] = useState("1");
  const [ricePricePerKg, setRicePricePerKg] = useState("15000");

  const goldPrice = Math.max(0, Number(goldPricePerGram) || 0);
  const nisabTahunan = goldPrice * 85;
  const nisabBulanan = nisabTahunan / 12;

  const totalMonthly =
    Math.max(0, Number(monthlyIncome) || 0) + Math.max(0, Number(otherIncome) || 0);
  const profesiWajib = totalMonthly >= nisabBulanan && nisabBulanan > 0;
  const zakatProfesi = profesiWajib ? totalMonthly * 0.025 : 0;

  const netMaal = Math.max(
    0,
    (Number(savings) || 0) - (Number(debt) || 0)
  );
  const maalWajib = netMaal >= nisabTahunan && nisabTahunan > 0;
  const zakatMaal = maalWajib ? netMaal * 0.025 : 0;

  const totalPeople = Math.max(1, Math.trunc(Number(peopleCount) || 1));
  const ricePrice = Math.max(0, Number(ricePricePerKg) || 0);
  const fitrahKg = totalPeople * 2.5;
  const fitrahMoney = fitrahKg * ricePrice;

  return (
    <div className="min-h-screen">
      <header
        style={{
          backgroundColor: "var(--bg-page)",
          borderColor: "var(--border-subtle)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex max-w-[800px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            style={{ color: "var(--text-primary)" }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Menu Utama</span>
          </Link>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[800px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6">
          <p
            style={{ color: "var(--accent)" }}
            className="text-xs font-semibold uppercase tracking-widest"
          >
            Hitung Kewajiban
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Kalkulator Zakat
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            Simulasi perhitungan Zakat Penghasilan, Zakat Maal (harta), dan Zakat Fitrah.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="mb-6 inline-flex rounded-xl border p-1"
          role="tablist"
          aria-label="Jenis zakat"
        >
          {(
            [
              { id: "profesi", label: "Zakat Penghasilan" },
              { id: "maal", label: "Zakat Maal" },
              { id: "fitrah", label: "Zakat Fitrah" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              style={
                tab === item.id
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { color: "var(--text-muted)" }
              }
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold transition"
            >
              {item.label}
            </button>
          ))}
        </div>

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="space-y-4 rounded-2xl border p-5 sm:p-6"
        >
          {tab !== "fitrah" && (
            <label className="block space-y-1.5">
              <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                Harga Emas per Gram (Rp) — Patokan Nisab 85 gram
              </span>
              <input
                type="number"
                min={0}
                value={goldPricePerGram}
                onChange={(e) => setGoldPricePerGram(e.target.value)}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none"
              />
            </label>
          )}

          {tab === "profesi" && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                    Penghasilan Bulanan (Rp)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(e.target.value)}
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                    className="w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                    Bonus / Penghasilan Lain (Rp)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={otherIncome}
                    onChange={(e) => setOtherIncome(e.target.value)}
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                    className="w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none"
                  />
                </label>
              </div>

              <div
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
                className="rounded-xl border p-4"
              >
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <p style={{ color: "var(--text-primary)" }} className="text-sm font-bold">
                    {profesiWajib
                      ? `Zakat Penghasilan (2,5%): ${formatRupiah(zakatProfesi)} / bulan`
                      : "Belum mencapai nisab bulanan"}
                  </p>
                </div>
                <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
                  Nisab bulanan (85 gr emas / 12): {formatRupiah(nisabBulanan)}
                </p>
              </div>
            </>
          )}

          {tab === "maal" && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                    Total Harta / Tabungan / Emas (Rp)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={savings}
                    onChange={(e) => setSavings(e.target.value)}
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                    className="w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                    Utang Jatuh Tempo (Rp)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={debt}
                    onChange={(e) => setDebt(e.target.value)}
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                    className="w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none"
                  />
                </label>
              </div>

              <div
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
                className="rounded-xl border p-4"
              >
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <p style={{ color: "var(--text-primary)" }} className="text-sm font-bold">
                    {maalWajib
                      ? `Zakat Maal (2,5%): ${formatRupiah(zakatMaal)}`
                      : "Belum mencapai nisab (85 gram emas)"}
                  </p>
                </div>
                <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
                  Harta bersih: {formatRupiah(netMaal)} • Nisab tahunan: {formatRupiah(nisabTahunan)} (haul 1 tahun).
                </p>
              </div>
            </>
          )}

          {tab === "fitrah" && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                    Jumlah Jiwa
                  </span>
                  <input
                    type="number"
                    min={1}
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(e.target.value)}
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                    className="w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                    Harga Beras per Kg (Rp)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={ricePricePerKg}
                    onChange={(e) => setRicePricePerKg(e.target.value)}
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                    className="w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none"
                  />
                </label>
              </div>

              <div
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
                className="rounded-xl border p-4"
              >
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <p style={{ color: "var(--text-primary)" }} className="text-sm font-bold">
                    Zakat Fitrah: {fitrahKg.toFixed(1)} kg beras (atau {formatRupiah(fitrahMoney)})
                  </p>
                </div>
                <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
                  Dihitung 2,5 kg beras per jiwa untuk {totalPeople} jiwa.
                </p>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
