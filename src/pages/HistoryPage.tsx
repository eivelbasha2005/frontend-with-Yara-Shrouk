import { useApp } from "../contexts/AppContext";
import type { VitalReading } from "../types";

type StatusKey = VitalReading["status"];

const readings: VitalReading[] = [
  { date: "Today", time: "08:30 AM", bp: "128/82", hr: "72", spo2: "98%", glucose: "96", status: "normal" },
  { date: "Today", time: "12:15 PM", bp: "135/88", hr: "78", spo2: "97%", glucose: "112", status: "elevated" },
  { date: "Today", time: "03:45 PM", bp: "158/98", hr: "88", spo2: "96%", glucose: "104", status: "critical" },
  { date: "Yesterday", time: "08:20 AM", bp: "126/80", hr: "70", spo2: "98%", glucose: "94", status: "normal" },
  { date: "Yesterday", time: "08:50 PM", bp: "132/85", hr: "74", spo2: "97%", glucose: "108", status: "elevated" },
  { date: "Apr 11", time: "09:00 AM", bp: "124/79", hr: "68", spo2: "99%", glucose: "91", status: "normal" },
  { date: "Apr 11", time: "07:30 PM", bp: "130/83", hr: "76", spo2: "97%", glucose: "105", status: "elevated" },
];

const statusColors: Record<StatusKey, { color: string; bg: string; label: string }> = {
  normal: { color: "#16A34A", bg: "#DCFCE7", label: "Normal" },
  elevated: { color: "#B45309", bg: "#FEF3C7", label: "Elevated" },
  critical: { color: "#DC2626", bg: "#FEE2E2", label: "High" },
};

export function HistoryPage() {
  const { colors, t } = useApp();

  const grouped = readings.reduce<Record<string, VitalReading[]>>((acc, r) => {
    (acc[r.date] = acc[r.date] || []).push(r);
    return acc;
  }, {});

  const filterOptions = [
    t("history_days7"),
    t("history_days30"),
    t("history_months3"),
    t("history_all"),
  ];

  return (
    <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>

      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: colors.textPrimary, margin: "0 0 4px", letterSpacing: "-0.03em" }}>{t("history_title")}</h1>
        <p style={{ fontSize: 14, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{t("history_subtitle")}</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {filterOptions.map((label, i) => (
          <div key={i} style={{
            padding: "8px 18px",
            borderRadius: 20,
            background: i === 0 ? "#1A6BCC" : colors.cardBg,
            border: `1px solid ${i === 0 ? "#1A6BCC" : colors.border}`,
            fontSize: 13,
            fontWeight: 600,
            color: i === 0 ? "white" : colors.textSecondary,
            cursor: "pointer",
            boxShadow: i !== 0 ? "0 1px 4px rgba(15,31,61,0.04)" : "none",
            transition: "background 0.3s",
          }}>
            {label}
          </div>
        ))}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
        gap: 12,
        marginBottom: 24,
      }}>
        {[
          { labelKey: "history_avgBP" as const, value: "130/83", color: "#F59E0B", bg: "#FEF3C7" },
          { labelKey: "history_avgHR" as const, value: "76 bpm", color: "#EF4444", bg: "#FEE2E2" },
          { labelKey: "history_avgSpO2" as const, value: "97.4%", color: "#0DC9B1", bg: "#E6FAF8" },
          { labelKey: "history_avgGlucose" as const, value: "101 mg/dL", color: "#3B82F6", bg: "#DBEAFE" },
        ].map((stat, i) => (
          <div key={i} style={{
            background: colors.cardBg,
            borderRadius: 16,
            padding: "16px",
            textAlign: "center",
            boxShadow: "0 2px 8px rgba(15,31,61,0.06)",
            border: `1px solid ${stat.bg}`,
            transition: "background 0.3s",
          }}>
            <p style={{ fontSize: 20, fontWeight: 800, color: stat.color, margin: "0 0 4px" }}>{stat.value}</p>
            <p style={{ fontSize: 12, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{t(stat.labelKey)}</p>
          </div>
        ))}
      </div>

      <div style={{
        background: colors.cardBg,
        borderRadius: 20,
        padding: "20px",
        marginBottom: 24,
        boxShadow: "0 2px 8px rgba(15,31,61,0.06)",
        transition: "background 0.3s",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: colors.textPrimary, margin: 0 }}>{t("history_bpTrend")}</h2>
          <div style={{ display: "flex", gap: 14 }}>
            {[
              { labelKey: "history_systolic" as const, color: "#1A6BCC" },
              { labelKey: "history_diastolic" as const, color: "#0DC9B1" },
            ].map((l, i) => (
              <div key={i} style={{ display: "flex", gap: 5, alignItems: "center" }}>
                <div style={{ width: 12, height: 3, borderRadius: 2, background: l.color }} />
                <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500 }}>{t(l.labelKey)}</span>
              </div>
            ))}
          </div>
        </div>
        <svg width="100%" height="100" viewBox="0 0 700 100" preserveAspectRatio="none" fill="none">
          <path d="M0 40 C80 35 160 45 240 28 C320 20 400 42 480 30 C560 18 640 35 700 25" stroke="#1A6BCC" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M0 60 C80 55 160 60 240 50 C320 45 400 60 480 52 C560 46 640 56 700 50" stroke="#0DC9B1" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M190 0 H230 V100 H190 Z" fill="#EF4444" opacity="0.05" />
          <line x1="210" y1="0" x2="210" y2="100" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.4" />
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
            <span key={d} style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>{d}</span>
          ))}
        </div>
      </div>

      <h2 style={{ fontSize: 15, fontWeight: 700, color: colors.textMuted, margin: "0 0 14px", letterSpacing: "0.04em", textTransform: "uppercase" }}>{t("history_readingsLog")}</h2>

      {Object.entries(grouped).map(([date, dayReadings]) => (
        <div key={date} style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary, margin: "0 0 10px" }}>{date}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {dayReadings.map((r, i) => {
              const s = statusColors[r.status];
              return (
                <div key={i} style={{
                  background: colors.cardBg,
                  borderRadius: 14,
                  padding: "14px 18px",
                  boxShadow: "0 1px 4px rgba(15,31,61,0.06)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  border: `1px solid ${r.status === "critical" ? "#FECACA" : colors.border}`,
                  gap: 16,
                  transition: "background 0.3s",
                }}>
                  <div style={{ minWidth: 80 }}>
                    <div style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500, marginBottom: 4 }}>{r.time}</div>
                    <div style={{ display: "inline-flex", alignItems: "center", padding: "3px 8px", borderRadius: 6, background: s.bg }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.label}</span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px 20px", flex: 1 }}>
                    <div>
                      <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500, display: "block" }}>BP</span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: colors.textPrimary }}>{r.bp}</span>
                      <span style={{ fontSize: 10, color: colors.textMuted }}> mmHg</span>
                    </div>
                    <div>
                      <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500, display: "block" }}>HR</span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: colors.textPrimary }}>{r.hr}</span>
                      <span style={{ fontSize: 10, color: colors.textMuted }}> bpm</span>
                    </div>
                    <div>
                      <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500, display: "block" }}>SpO₂</span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: colors.textPrimary }}>{r.spo2}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500, display: "block" }}>Glucose</span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: colors.textPrimary }}>{r.glucose}</span>
                      <span style={{ fontSize: 10, color: colors.textMuted }}> mg/dL</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
