import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";
import { HealthBarChart } from "../../components/charts/HealthBarChart";

interface BPReading { time: string; sys: number; dia: number; }
type StatusKey = "normal" | "elevated" | "critical";
interface LogEntry { time: string; sys: number; dia: number; status: StatusKey; }

export function VitalBPPage() {
  const { colors, t } = useApp();

  const readings: BPReading[] = [
    { time: "06:00", sys: 122, dia: 78 }, { time: "08:00", sys: 128, dia: 82 },
    { time: "10:00", sys: 135, dia: 88 }, { time: "12:00", sys: 130, dia: 84 },
    { time: "14:00", sys: 142, dia: 92 }, { time: "16:00", sys: 158, dia: 98 },
    { time: "18:00", sys: 136, dia: 86 }, { time: "Now", sys: 130, dia: 83 },
  ];

  const log: LogEntry[] = [
    { time: "06:00 AM", sys: 122, dia: 78, status: "normal" },
    { time: "08:30 AM", sys: 128, dia: 82, status: "normal" },
    { time: "10:00 AM", sys: 135, dia: 88, status: "elevated" },
    { time: "02:00 PM", sys: 142, dia: 92, status: "elevated" },
    { time: "04:00 PM", sys: 158, dia: 98, status: "critical" },
  ];

  const statusStyle: Record<StatusKey, { color: string; bg: string; label: string }> = {
    normal: { color: "#16A34A", bg: "#DCFCE7", label: t("common_normal") },
    elevated: { color: "#B45309", bg: "#FEF3C7", label: t("common_elevated") },
    critical: { color: "#DC2626", bg: "#FEE2E2", label: t("common_high") },
  };

  return (
    <div style={{ padding: "24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <Link to="/dashboard" style={{ width: 42, height: 42, borderRadius: 12, border: `1.5px solid ${colors.border}`, background: colors.cardBg, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "background 0.3s" }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 6L8 10L12 14" stroke={colors.textPrimary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.textPrimary, margin: 0 }}>{t("vital_bp")}</h1>
          <p style={{ fontSize: 13, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{t("vitals_bpUnit")}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 16 }}>
        <div style={{ background: colors.cardBg, borderRadius: 24, padding: "24px", boxShadow: "0 4px 16px rgba(15,31,61,0.08)", position: "relative", overflow: "hidden", transition: "background 0.3s" }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,158,11,0.10) 0%, transparent 70%)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: "#FEF3C7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M15 4C10.58 4 7 7.58 7 12C7 17 11 20 15 20C19 20 23 17 23 12C23 7.58 19.42 4 15 4Z" fill="#F59E0B" opacity="0.25" />
                <path d="M15 8V13.5L18 15.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 20L4 26H26L24 20" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 23H26" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 52, fontWeight: 900, color: colors.textPrimary, letterSpacing: "-0.04em", lineHeight: 1 }}>128</span>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#F59E0B" }}>SYS mmHg</span>
                  <div style={{ width: 20, height: 1.5, background: colors.textMuted, margin: "4px 0" }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#1A6BCC" }}>DIA 82</span>
                </div>
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#FEF3C7", borderRadius: 10, padding: "5px 12px" }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#F59E0B" }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#B45309" }}>Stage 1 Elevated</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[{ label: "Morning Avg", value: "125/80", color: "#22C55E", bg: "#DCFCE7" }, { label: "Peak Today", value: "158/98", color: "#DC2626", bg: "#FEE2E2" }, { label: "7-Day Avg", value: "131/84", color: "#F59E0B", bg: "#FEF3C7" }].map((s, i) => (
              <div key={i} style={{ flex: 1, background: s.bg, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}>
                <p style={{ fontSize: 14, fontWeight: 800, color: s.color, margin: "0 0 2px" }}>{s.value}</p>
                <p style={{ fontSize: 10, color: "#4A6080", margin: 0, fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: colors.cardBg, borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary, margin: "0 0 14px" }}>{t("vitals_bpClassification")}</p>
          {[{ label: "Normal", range: "< 120/80", color: "#22C55E", fill: 40 }, { label: "Elevated", range: "120–129/80", color: "#F59E0B", fill: 60 }, { label: "Stage 1", range: "130–139/80–89", color: "#F97316", fill: 75 }, { label: "Stage 2", range: "≥ 140/90", color: "#DC2626", fill: 90 }].map((row, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: row.color, flexShrink: 0 }} />
              <div style={{ minWidth: 80 }}><span style={{ fontSize: 13, fontWeight: 600, color: colors.textPrimary }}>{row.label}</span></div>
              <div style={{ flex: 1, height: 6, background: colors.borderLight, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${row.fill}%`, height: "100%", background: row.color, borderRadius: 3, opacity: 0.7 }} />
              </div>
              <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500, flexShrink: 0, textAlign: "right", minWidth: 90 }}>{row.range}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: `linear-gradient(180deg, ${colors.cardBg} 0%, ${colors.pageBg} 180%)`, borderRadius: 24, padding: "22px", marginBottom: 16, boxShadow: "0 14px 32px rgba(2,6,23,0.14)", border: `1px solid ${colors.border}`, transition: "background 0.3s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <span style={{ fontSize: 16, fontWeight: 800, color: colors.textPrimary, display: "block" }}>{t("vitals_todaysTrend")}</span>
            <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 600 }}>Dual bar view for systolic and diastolic values</span>
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            {[{ label: t("history_systolic"), color: "#F59E0B" }, { label: t("history_diastolic"), color: "#1A6BCC" }].map((l, i) => (
              <div key={i} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: l.color }} />
                <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 600 }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: colors.cardBg, borderRadius: 20, padding: "16px 14px 10px", border: `1px solid ${colors.borderLight}` }}>
          <HealthBarChart
            data={readings}
            series={[
              {
                key: "sys",
                label: t("history_systolic"),
                color: "#F59E0B",
                latestColor: "#FB923C",
                warningColor: "#F97316",
                criticalColor: "#EF4444",
                thresholds: { direction: "high", warning: 130, critical: 140 },
              },
              {
                key: "dia",
                label: t("history_diastolic"),
                color: "#38BDF8",
                latestColor: "#1D4ED8",
                warningColor: "#F59E0B",
                criticalColor: "#EF4444",
                thresholds: { direction: "high", warning: 80, critical: 90 },
              },
            ]}
            height={230}
            unit="mmHg"
            yDomain={[60, 170]}
            barSize={14}
            barGap={6}
            referenceBands={[{ y1: 60, y2: 120, fill: "#22C55E", opacity: 0.06 }]}
            tooltipLabel={t("vitals_todaysTrend")}
            tooltipValueFormatter={(value, label) => `${label}: ${value} mmHg`}
            xAxisColor={colors.accentBlue}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, padding: "0 4px" }}>
          <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 600 }}>Critical spike visible at 16:00</span>
          <span style={{ fontSize: 11, color: "#F97316", fontWeight: 700 }}>Now: 130/83 mmHg</span>
        </div>
      </div>

      <h2 style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, margin: "0 0 10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>{t("vitals_todaysLog")}</h2>
      <div style={{ background: colors.cardBg, borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
        {log.map((entry, i) => {
          const s = statusStyle[entry.status];
          return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderBottom: i < log.length - 1 ? `1px solid ${colors.borderLight}` : "none", background: entry.status === "critical" ? "rgba(239,68,68,0.06)" : "transparent" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                <span style={{ fontSize: 14, color: colors.textPrimary, fontWeight: 600 }}>{entry.time}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div>
                  <span style={{ fontSize: 17, fontWeight: 800, color: "#F59E0B" }}>{entry.sys}</span>
                  <span style={{ fontSize: 14, color: colors.textMuted, fontWeight: 500, margin: "0 4px" }}>/</span>
                  <span style={{ fontSize: 17, fontWeight: 800, color: "#1A6BCC" }}>{entry.dia}</span>
                  <span style={{ fontSize: 12, color: colors.textMuted, marginLeft: 4 }}>mmHg</span>
                </div>
                <div style={{ padding: "4px 10px", borderRadius: 6, background: s.bg }}><span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.label}</span></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
