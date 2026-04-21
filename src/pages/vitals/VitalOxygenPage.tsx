import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";
import { HealthBarChart } from "../../components/charts/HealthBarChart";

interface OxygenReading { time: string; value: number; }

export function VitalOxygenPage() {
  const { colors, t } = useApp();

  const readings: OxygenReading[] = [
    { time: "06:00", value: 97 }, { time: "08:00", value: 98 }, { time: "10:00", value: 98 },
    { time: "12:00", value: 97 }, { time: "14:00", value: 96 }, { time: "16:00", value: 97 },
    { time: "18:00", value: 98 }, { time: "Now", value: 98 },
  ];

  return (
    <div style={{ padding: "24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <Link to="/dashboard" style={{ width: 42, height: 42, borderRadius: 12, border: `1.5px solid ${colors.border}`, background: colors.cardBg, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "background 0.3s" }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 6L8 10L12 14" stroke={colors.textPrimary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.textPrimary, margin: 0 }}>{t("vital_oxygen")}</h1>
          <p style={{ fontSize: 13, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{t("vitals_oxygenUnit")}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 16 }}>
        <div style={{ background: colors.cardBg, borderRadius: 24, padding: "28px", boxShadow: "0 4px 16px rgba(15,31,61,0.08)", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", overflow: "hidden", transition: "background 0.3s" }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,201,177,0.12) 0%, transparent 70%)" }} />
          <div style={{ position: "relative", width: 160, height: 160, marginBottom: 16 }}>
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="68" fill="none" stroke={colors.borderLight} strokeWidth="14" />
              <circle cx="80" cy="80" r="68" fill="none" stroke="#0DC9B1" strokeWidth="14" strokeDasharray={`${0.98 * 2 * Math.PI * 68} ${2 * Math.PI * 68}`} strokeLinecap="round" transform="rotate(-90 80 80)" />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 44, fontWeight: 900, color: colors.textPrimary, letterSpacing: "-0.03em", lineHeight: 1 }}>98</span>
              <span style={{ fontSize: 18, color: "#0DC9B1", fontWeight: 700 }}>%</span>
              <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500, marginTop: 4 }}>SpO₂</span>
            </div>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#DCFCE7", borderRadius: 20, padding: "8px 18px", marginBottom: 16 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E" }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: "#16A34A" }}>{t("common_excellent")} · Normal Range</span>
          </div>
          <div style={{ display: "flex", gap: 28 }}>
            {[{ label: "Min Today", value: "96%" }, { label: "Max Today", value: "99%" }, { label: "Avg 7 Days", value: "97.4%" }].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <p style={{ fontSize: 16, fontWeight: 800, color: colors.textPrimary, margin: "0 0 2px" }}>{s.value}</p>
                <p style={{ fontSize: 11, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: colors.cardBg, borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
          <div style={{ padding: "16px 18px", borderBottom: `1px solid ${colors.borderLight}` }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: colors.textPrimary }}>{t("vitals_readingHistory")}</span>
          </div>
          {readings.slice(-5).reverse().map((r, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 18px", borderBottom: i < 4 ? `1px solid ${colors.borderLight}` : "none" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.value >= 97 ? "#22C55E" : r.value >= 95 ? "#F59E0B" : "#EF4444" }} />
                <span style={{ fontSize: 14, color: colors.textPrimary, fontWeight: 600 }}>{r.time}</span>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: colors.textPrimary }}>{r.value}%</span>
                <div style={{ padding: "4px 10px", borderRadius: 6, background: r.value >= 97 ? "#DCFCE7" : "#FEF3C7" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: r.value >= 97 ? "#16A34A" : "#B45309" }}>{r.value >= 97 ? t("common_normal") : "Low"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: `linear-gradient(180deg, ${colors.cardBg} 0%, ${colors.pageBg} 180%)`, borderRadius: 24, padding: "22px", marginBottom: 14, boxShadow: "0 14px 32px rgba(2,6,23,0.14)", border: `1px solid ${colors.border}`, transition: "background 0.3s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, gap: 10 }}>
          <div>
            <span style={{ fontSize: 16, fontWeight: 800, color: colors.textPrimary, display: "block", marginBottom: 4 }}>{t("vitals_todaysReadings")}</span>
            <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 600 }}>Stable oxygen values with the latest bar emphasized</span>
          </div>
          <div style={{ padding: "6px 10px", borderRadius: 999, background: "#DCFCE7", color: "#16A34A", fontSize: 11, fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase" }}>
            Excellent
          </div>
        </div>
        <div style={{ background: colors.cardBg, borderRadius: 20, padding: "16px 14px 10px", border: `1px solid ${colors.borderLight}` }}>
          <HealthBarChart
            data={readings}
            series={[
              {
                key: "value",
                label: t("vital_oxygen"),
                color: "#2DD4BF",
                latestColor: "#14B8A6",
                warningColor: "#F59E0B",
                criticalColor: "#EF4444",
                thresholds: { direction: "low", warning: 95, critical: 92 },
              },
            ]}
            height={220}
            unit="%"
            yDomain={[92, 100]}
            referenceBands={[{ y1: 95, y2: 100, fill: "#22C55E", opacity: 0.08 }]}
            tooltipLabel={t("vitals_todaysReadings")}
            xAxisColor={colors.accentBlue}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, padding: "0 4px" }}>
          <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 600 }}>Target band 95-100%</span>
          <span style={{ fontSize: 11, color: "#14B8A6", fontWeight: 700 }}>Now: 98%</span>
        </div>
      </div>

      <div style={{ background: colors.navActiveBg, borderRadius: 16, padding: "16px 18px", border: `1px solid ${colors.border}` }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: colors.accentBlue, margin: "0 0 6px" }}>About SpO₂</p>
        <p style={{ fontSize: 13, color: colors.textSecondary, margin: 0, lineHeight: 1.55 }}>Normal SpO₂ is 95–100%. Below 90% requires immediate medical attention. Readings can vary with movement or cold hands.</p>
      </div>
    </div>
  );
}
