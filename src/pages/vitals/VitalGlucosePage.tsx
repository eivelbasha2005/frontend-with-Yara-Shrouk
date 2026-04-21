import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";
import { HealthBarChart } from "../../components/charts/HealthBarChart";

interface GlucoseReading { time: string; value: number; label: string; }
interface GlucoseStatus { color: string; bg: string; label: string; }

function getStatus(v: number): GlucoseStatus {
  if (v < 70) return { color: "#DC2626", bg: "#FEE2E2", label: "Low" };
  if (v <= 99) return { color: "#16A34A", bg: "#DCFCE7", label: "Normal" };
  if (v <= 140) return { color: "#B45309", bg: "#FEF3C7", label: "Elevated" };
  return { color: "#DC2626", bg: "#FEE2E2", label: "High" };
}

export function VitalGlucosePage() {
  const { colors, t } = useApp();

  const readings: GlucoseReading[] = [
    { time: "06:00", value: 94, label: "Fasting" }, { time: "07:30", value: 96, label: "Pre-meal" },
    { time: "09:30", value: 142, label: "Post-meal" }, { time: "12:00", value: 104, label: "Pre-meal" },
    { time: "14:00", value: 156, label: "Post-meal" }, { time: "17:00", value: 98, label: "Pre-meal" },
    { time: "19:00", value: 132, label: "Post-meal" }, { time: "Now", value: 96, label: "Bedtime" },
  ];
  const log = [...readings].reverse();

  return (
    <div style={{ padding: "24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <Link to="/dashboard" style={{ width: 42, height: 42, borderRadius: 12, border: `1.5px solid ${colors.border}`, background: colors.cardBg, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "background 0.3s" }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 6L8 10L12 14" stroke={colors.textPrimary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.textPrimary, margin: 0 }}>{t("vital_glucose")}</h1>
          <p style={{ fontSize: 13, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{t("vitals_glucoseUnit")}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 16 }}>
        <div style={{ background: colors.cardBg, borderRadius: 24, padding: "24px", boxShadow: "0 4px 16px rgba(15,31,61,0.08)", position: "relative", overflow: "hidden", transition: "background 0.3s" }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: "#DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M15 5C15 5 7 14 7 19C7 23.42 10.58 27 15 27C19.42 27 23 23.42 23 19C23 14 15 5 15 5Z" fill="#3B82F6" opacity="0.25" stroke="#3B82F6" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M10 20C10.5 22.5 12.5 24 15 24" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 52, fontWeight: 900, color: colors.textPrimary, letterSpacing: "-0.04em", lineHeight: 1 }}>96</span>
                <span style={{ fontSize: 16, color: "#3B82F6", fontWeight: 700 }}>mg/dL</span>
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#DCFCE7", borderRadius: 10, padding: "4px 12px" }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E" }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: "#16A34A" }}>Within Target</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[{ label: "Fasting", value: "94", color: "#22C55E", bg: "#DCFCE7" }, { label: "Peak Today", value: "156", color: "#DC2626", bg: "#FEE2E2" }, { label: "Daily Avg", value: "115", color: "#3B82F6", bg: "#DBEAFE" }].map((s, i) => (
              <div key={i} style={{ flex: 1, background: s.bg, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}>
                <p style={{ fontSize: 15, fontWeight: 800, color: s.color, margin: "0 0 2px" }}>{s.value}</p>
                <p style={{ fontSize: 10, color: "#4A6080", margin: 0, fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: colors.cardBg, borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary, margin: "0 0 14px" }}>Glucose Reference Ranges</p>
          {[{ label: "Low", range: "< 70", color: "#DC2626", bg: "#FEE2E2", note: "Hypoglycemia" }, { label: "Fasting Normal", range: "70–99", color: "#22C55E", bg: "#DCFCE7", note: "Target" }, { label: "Pre-Diabetes", range: "100–125", color: "#F59E0B", bg: "#FEF3C7", note: "Monitor" }, { label: "Diabetic", range: "≥ 126", color: "#DC2626", bg: "#FEE2E2", note: "Consult Doctor" }, { label: "Post-meal OK", range: "< 140", color: "#3B82F6", bg: "#DBEAFE", note: "2 hrs after eating" }].map((row, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: i < 4 ? 10 : 0, marginBottom: i < 4 ? 10 : 0, borderBottom: i < 4 ? `1px solid ${colors.borderLight}` : "none" }}>
              <div style={{ minWidth: 60, padding: "3px 6px", borderRadius: 6, background: row.bg, textAlign: "center" }}><span style={{ fontSize: 10, fontWeight: 700, color: row.color }}>{row.label}</span></div>
              <span style={{ fontSize: 13, fontWeight: 700, color: colors.textPrimary, flex: 1 }}>{row.range} <span style={{ fontWeight: 400, color: colors.textMuted }}>mg/dL</span></span>
              <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>{row.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: `linear-gradient(180deg, ${colors.cardBg} 0%, ${colors.pageBg} 180%)`, borderRadius: 24, padding: "22px", marginBottom: 16, boxShadow: "0 14px 32px rgba(2,6,23,0.14)", border: `1px solid ${colors.border}`, transition: "background 0.3s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, gap: 10 }}>
          <div>
            <span style={{ fontSize: 16, fontWeight: 800, color: colors.textPrimary, display: "block", marginBottom: 4 }}>{t("vitals_todaysPattern")}</span>
            <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 600 }}>Target band in green, warning spikes in orange and red</span>
          </div>
          <div style={{ padding: "6px 10px", borderRadius: 999, background: "#DBEAFE", color: "#2563EB", fontSize: 11, fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase" }}>
            In target now
          </div>
        </div>
        <div style={{ background: colors.cardBg, borderRadius: 20, padding: "16px 14px 10px", border: `1px solid ${colors.borderLight}` }}>
          <HealthBarChart
            data={readings}
            series={[
              {
                key: "value",
                label: t("vital_glucose"),
                color: "#3B82F6",
                latestColor: "#0EA5E9",
                warningColor: "#F59E0B",
                criticalColor: "#EF4444",
                thresholds: { direction: "high", warning: 140, critical: 155 },
              },
            ]}
            height={230}
            unit="mg/dL"
            yDomain={[65, 180]}
            referenceBands={[{ y1: 70, y2: 140, fill: "#22C55E", opacity: 0.08 }]}
            tooltipLabel={t("vitals_todaysPattern")}
            tooltipValueFormatter={(value, _label, datum) => `${value} mg/dL • ${datum.label}`}
            xAxisColor={colors.accentBlue}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, padding: "0 4px" }}>
          <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 600 }}>Target range: 70-140 mg/dL</span>
          <span style={{ fontSize: 11, color: "#0EA5E9", fontWeight: 700 }}>Now: 96 mg/dL</span>
        </div>
      </div>

      <h2 style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, margin: "0 0 10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>{t("vitals_todaysLog")}</h2>
      <div style={{ background: colors.cardBg, borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
        {log.map((entry, i) => {
          const s = getStatus(entry.value);
          return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 18px", borderBottom: i < log.length - 1 ? `1px solid ${colors.borderLight}` : "none", background: entry.value > 140 ? "rgba(239,68,68,0.05)" : "transparent" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                <div>
                  <span style={{ fontSize: 14, color: colors.textPrimary, fontWeight: 600 }}>{entry.time}</span>
                  <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500, marginLeft: 8 }}>{entry.label}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 17, fontWeight: 800, color: colors.textPrimary }}>{entry.value}<span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500, marginLeft: 3 }}>mg/dL</span></span>
                <div style={{ padding: "4px 10px", borderRadius: 6, background: s.bg }}><span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.label}</span></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
