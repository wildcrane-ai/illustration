import type { CSSProperties, ReactNode } from "react";

/** Authentic macOS Sonoma/Sequoia window chrome (app titlebar or Safari-style toolbar). */
export function MacWindowFrame({
  title,
  url,
  theme = "light",
  radius = 12,
  trafficLights = true,
  showNavButtons,
  rightSlot,
  style,
  bodyStyle,
  children,
}: {
  title?: string;
  url?: string;
  theme?: "light" | "dark";
  radius?: number;
  trafficLights?: boolean;
  showNavButtons?: boolean;
  rightSlot?: ReactNode;
  style?: CSSProperties;
  bodyStyle?: CSSProperties;
  children: ReactNode;
}) {
  const dark = theme === "dark";
  const isBrowser = Boolean(url);
  const nav = showNavButtons ?? isBrowser;

  const barBg = dark ? "#28292D" : "#F6F6F7";
  const divider = dark ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.08)";
  const bodyBg = dark ? "#14161A" : "#FFFFFF";
  const titleColor = dark ? "rgba(255,255,255,0.78)" : "rgba(0,0,0,0.72)";
  const iconColor = dark ? "rgba(255,255,255,0.42)" : "rgba(0,0,0,0.38)";

  const lights: ReadonlyArray<{ fill: string; stroke: string }> = [
    { fill: "#FF5F57", stroke: "rgba(224,68,62,0.85)" },
    { fill: "#FEBC2E", stroke: "rgba(222,161,35,0.85)" },
    { fill: "#28C840", stroke: "rgba(26,171,41,0.85)" },
  ];

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        borderRadius: radius,
        background: bodyBg,
        boxShadow: dark
          ? "0 0 0 0.5px rgba(255,255,255,0.18), 0 0 0 1px rgba(0,0,0,0.65), 0 28px 64px -14px rgba(0,0,0,0.58)"
          : "0 0 0 0.5px rgba(0,0,0,0.16), 0 24px 54px -14px rgba(0,0,0,0.18), 0 4px 12px -2px rgba(0,0,0,0.06)",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          height: isBrowser ? 44 : 38,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: barBg,
          boxShadow: dark
            ? "inset 0 0.5px 0 rgba(255,255,255,0.12)"
            : "inset 0 0.5px 0 rgba(255,255,255,0.9)",
          borderBottom: `1px solid ${divider}`,
          flexShrink: 0,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, zIndex: 1 }}>
          {trafficLights && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              {lights.map((dot) => (
                <span
                  key={dot.fill}
                  aria-hidden="true"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: dot.fill,
                    boxShadow: `inset 0 0 0 0.5px ${dot.stroke}`,
                  }}
                />
              ))}
            </div>
          )}

          {nav && (
            <div
              aria-hidden="true"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, color: iconColor }}
            >
              <svg width={14} height={14} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 3.5L5.5 8L10 12.5" />
              </svg>
              <svg width={14} height={14} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.48 }}>
                <path d="M6 3.5L10.5 8L6 12.5" />
              </svg>
            </div>
          )}
        </div>

        {url ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              minWidth: 220,
              maxWidth: "56%",
              height: 26,
              padding: "0 14px",
              borderRadius: 6,
              background: dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.045)",
              boxShadow: dark
                ? "inset 0 0.5px 0 rgba(255,255,255,0.06)"
                : "inset 0 0.5px 1px rgba(0,0,0,0.05)",
              color: titleColor,
              fontSize: 12.5,
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {url}
          </div>
        ) : title ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              maxWidth: "60%",
              color: titleColor,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </div>
        ) : null}

        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, zIndex: 1 }}>
          {rightSlot}
        </div>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          minHeight: 0,
          overflow: "hidden",
          ...bodyStyle,
        }}
      >
        {children}
      </div>
    </div>
  );
}
