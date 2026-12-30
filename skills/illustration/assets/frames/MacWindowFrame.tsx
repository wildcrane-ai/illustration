import type { CSSProperties, ReactNode } from "react";

/** Responsive macOS window chrome (app or browser URL bar) for screenshots and code-rendered UI. */
export function MacWindowFrame({
  title,
  url,
  theme = "light",
  radius = 14,
  trafficLights = true,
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
  rightSlot?: ReactNode;
  style?: CSSProperties;
  bodyStyle?: CSSProperties;
  children: ReactNode;
}) {
  const dark = theme === "dark";
  const border = dark ? "rgba(255,255,255,0.12)" : "rgba(15,20,28,0.1)";
  const barBg = dark
    ? "linear-gradient(180deg, #27292f 0%, #1f2126 100%)"
    : "linear-gradient(180deg, #f7f7f8 0%, #eceef1 100%)";
  const bodyBg = dark ? "#14161a" : "#ffffff";
  const textColor = dark ? "rgba(255,255,255,0.72)" : "rgba(15,20,28,0.68)";

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        borderRadius: radius,
        background: bodyBg,
        border: `1px solid ${border}`,
        boxShadow: dark
          ? "0 24px 60px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.25)"
          : "0 20px 50px rgba(15,20,28,0.12), 0 2px 6px rgba(15,20,28,0.06)",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          height: url ? 42 : 36,
          padding: "0 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: barBg,
          borderBottom: `1px solid ${border}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, zIndex: 1 }}>
          {trafficLights &&
            (["#FF5F57", "#FEBC2E", "#28C840"] as const).map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  background: dot,
                  boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.14)",
                }}
              />
            ))}
        </div>

        {url ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              maxWidth: "56%",
              height: 24,
              padding: "0 14px",
              borderRadius: 7,
              background: dark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.88)",
              border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(15,20,28,0.08)"}`,
              color: textColor,
              fontSize: 12,
              lineHeight: "22px",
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
              color: textColor,
              fontSize: 12.5,
              fontWeight: 600,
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

      <div style={{ position: "relative", width: "100%", flex: 1, minHeight: 0, ...bodyStyle }}>
        {children}
      </div>
    </div>
  );
}
