import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";
import { HealthBarChart } from "../../components/charts/HealthBarChart";

interface HRReading { time: string; value: number; }

export function VitalHeartRatePage() {
  const { colors, t } = useApp();

  const readings: HRReading[] = [
    { time: "06:00", value: 68 }, { time: "08:00", value: 72 }, { time: "10:00", value: 88 },
    { time: "12:00", value: 76 }, { time: "14:00", value: 80 }, { time: "16:00", value: 72 },
    { time: "18:00", value: 70 }, { time: "Now", value: 72 },
  ];

  return (
    <div style={{ padding: "24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <Link to="/dashboard" style={{ width: 42, height: 42, borderRadius: 12, border: `1.5px solid ${colors.border}`, background: colors.cardBg, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "background 0.3s" }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 6L8 10L12 14" stroke={colors.textPrimary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.textPrimary, margin: 0 }}>{t("vital_hr")}</h1>
          <p style={{ fontSize: 13, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{t("vitals_hrUnit")}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 16 }}>
        <div style={{ background: colors.cardBg, borderRadius: 24, padding: "24px", boxShadow: "0 4px 16px rgba(15,31,61,0.08)", position: "relative", overflow: "hidden", transition: "background 0.3s" }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)" }} />
          <svg width="100%" height="44" viewBox="0 0 340 44" preserveAspectRatio="none" fill="none" style={{ marginBottom: 16 }}>
            <path d="M0 22 H80 L90 5 L100 40 L110 10 L120 35 L130 22 H180 L190 5 L200 40 L210 10 L220 35 L230 22 H340" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, background: "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><path d="M8 12C8 7.582 10.5 6 13 6C15.1 6 16.4 7 18 8.8C19.6 7 20.9 6 23 6C25.5 6 28 7.582 28 12C28 19 18 24 18 24C18 24 8 19 8 12Z" fill="#EF4444" /></svg>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 56, fontWeight: 900, color: colors.textPrimary, letterSpacing: "-0.04em", lineHeight: 1 }}>72</span>
                <span style={{ fontSize: 20, color: "#EF4444", fontWeight: 700 }}>bpm</span>
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#DCFCE7", borderRadius: 12, padding: "5px 12px", marginTop: 6 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E" }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#16A34A" }}>{t("common_normal")} Range</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {[{ label: "Resting", value: "68 bpm", color: "#22C55E", bg: "#DCFCE7" }, { label: "Peak Today", value: "88 bpm", color: "#F59E0B", bg: "#FEF3C7" }, { label: "Avg 7 Days", value: "74 bpm", color: "#1A6BCC", bg: "#EBF3FF" }].map((s, i) => (
              <div key={i} style={{ flex: 1, background: s.bg, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}>
                <p style={{ fontSize: 15, fontWeight: 800, color: s.color, margin: "0 0 2px" }}>{s.value}</p>
                <p style={{ fontSize: 11, color: "#4A6080", margin: 0, fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: "#FEE2E2", borderRadius: 16, padding: "16px 18px", border: "1px solid #FECACA" }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#DC2626", margin: "0 0 6px" }}>Peak Alert – 10:00 AM</p>
            <p style={{ fontSize: 13, color: "#7F1D1D", margin: 0, lineHeight: 1.55 }}>Heart rate reached 88 bpm, slightly above your personal normal. This may be due to activity or stress.</p>
          </div>
          <div style={{ background: colors.navActiveBg, borderRadius: 16, padding: "16px 18px", border: `1px solid ${colors.border}` }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: colors.accentBlue, margin: "0 0 6px" }}>About {t("vital_hr")}</p>
            <p style={{ fontSize: 13, color: colors.textSecondary, margin: 0, lineHeight: 1.55 }}>Normal resting heart rate is 60–100 bpm. Values above 100 (tachycardia) or below 60 (bradycardia) should be monitored.</p>
          </div>
        </div>
      </div>

      <div style={{ background: `linear-gradient(180deg, ${colors.cardBg} 0%, ${colors.pageBg} 180%)`, borderRadius: 24, padding: "22px", boxShadow: "0 14px 32px rgba(2,6,23,0.14)", border: `1px solid ${colors.border}`, transition: "background 0.3s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <span style={{ fontSize: 16, fontWeight: 800, color: colors.textPrimary, display: "block" }}>{t("vitals_todaysReadings")}</span>
            <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 600 }}>Latest reading highlighted in coral</span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["D", "W", "M"].map((p, i) => (
              <div key={i} style={{ width: 32, height: 28, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: i === 0 ? "#FEE2E2" : colors.borderLight, border: `1px solid ${i === 0 ? "#FECACA" : colors.border}`, fontSize: 12, fontWeight: 700, color: i === 0 ? "#EF4444" : colors.textMuted, cursor: "pointer" }}>{p}</div>
            ))}
          </div>
        </div>
        <div style={{ background: colors.cardBg, borderRadius: 20, padding: "16px 14px 10px", border: `1px solid ${colors.borderLight}` }}>
          <HealthBarChart
            data={readings}
            series={[
              {
                key: "value",
                label: t("vital_hr"),
                color: "#FB7185",
                latestColor: "#EF4444",
                warningColor: "#F59E0B",
                criticalColor: "#DC2626",
                thresholds: { direction: "high", warning: 85, critical: 100 },
              },
            ]}
            height={220}
            unit="bpm"
            yDomain={[55, 105]}
            referenceBands={[{ y1: 60, y2: 100, fill: "#22C55E", opacity: 0.08 }]}
            tooltipLabel={t("vitals_todaysReadings")}
            xAxisColor={colors.accentBlue}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, padding: "0 4px" }}>
          <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 600 }}>Resting zone 60-100 bpm</span>
          <span style={{ fontSize: 11, color: "#EF4444", fontWeight: 700 }}>Now: 72 bpm</span>
        </div>
      </div>
    </div>
  );
}
