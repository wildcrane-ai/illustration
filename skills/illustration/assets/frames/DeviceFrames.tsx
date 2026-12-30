import type { CSSProperties, ReactNode } from "react";

/** Uniformly scales a native-resolution screen into a frame without distorting typography or chrome. */
export function ScaledScreen({
  nativeWidth,
  nativeHeight,
  scale,
  style,
  children,
}: {
  nativeWidth: number;
  nativeHeight: number;
  scale: number;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        width: Math.round(nativeWidth * scale),
        height: Math.round(nativeHeight * scale),
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          width: nativeWidth,
          height: nativeHeight,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}

const camLensStyle = (size: number): CSSProperties => ({
  width: size,
  height: size,
  borderRadius: "50%",
  background:
    "radial-gradient(circle at 40% 38%, #8aa2d4 0%, #3a4f73 30%, #192438 54%, #06090e 78%)",
  boxShadow: "0 0 0 0.5px rgba(136, 146, 160, 0.52)",
});

function WifiAndBattery({
  size = 12,
  color = "currentColor",
  showSignal = false,
  showWifi = true,
}: {
  size?: number;
  color?: string;
  showSignal?: boolean;
  showWifi?: boolean;
}) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.5), color }}>
      {showSignal && (
        <svg height={size} viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
      )}
      {showWifi && (
        <svg height={size} viewBox="0 0 17 12" fill="currentColor" aria-hidden="true">
          <path d="M8.5 9.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm-3.6-2a5.5 5.5 0 0 1 7.2 0l1.2-1.3a7.3 7.3 0 0 0-9.6 0l1.2 1.3Zm-2.5-2.6a9.3 9.3 0 0 1 12.2 0l1.2-1.3a11.1 11.1 0 0 0-14.6 0l1.2 1.3Z" />
        </svg>
      )}
      <svg height={size} viewBox="0 0 27 13" fill="currentColor" aria-hidden="true">
        <rect
          x="0.5"
          y="0.5"
          width="23"
          height="12"
          rx="3.8"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
        />
        <rect x="2.2" y="2.2" width="19" height="8.6" rx="2.3" />
        <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fillOpacity="0.45" />
      </svg>
    </span>
  );
}

/** MacBook Pro (14"/16" notch silhouette) frame; scales cleanly to any width. */
export function MacBookProFrame({
  width = 820,
  finish = "silver",
  notch = true,
  screenBackground = "#0f1115",
  style,
  children,
}: {
  width?: number;
  finish?: "silver" | "space-black";
  notch?: boolean;
  screenBackground?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const lidWidth = Math.round(width * 0.91);
  const padX = Math.max(8, Math.round(width * 0.015));
  const padTop = Math.max(8, Math.round(width * 0.014));
  const padBottom = Math.max(11, Math.round(width * 0.02));
  const baseHeight = Math.max(12, Math.round(width * 0.026));
  const baseBg =
    finish === "space-black"
      ? "linear-gradient(90deg, rgba(10,12,16,0.55), transparent 6% 94%, rgba(10,12,16,0.55)), linear-gradient(180deg, #4b4f58 0 18%, #2b2e35 30% 68%, #1a1c21 100%)"
      : "linear-gradient(90deg, rgba(44,46,54,0.35), transparent 5% 95%, rgba(44,46,54,0.35)), linear-gradient(180deg, #f2f4f7 0 14%, #d3d6dd 24% 62%, #979ba6 100%)";

  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: lidWidth,
          aspectRatio: "680 / 446",
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          borderRadius: `${Math.round(width * 0.028)}px ${Math.round(width * 0.028)}px 4px 4px`,
          background: "#0b0c0f",
          boxSizing: "border-box",
          boxShadow:
            "inset 0 0 0 1px rgba(190,192,200,0.6), inset 0 2px 2px rgba(242,244,250,0.32), 0 26px 56px -14px rgba(15,20,28,0.38)",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: `${Math.round(width * 0.016)}px ${Math.round(width * 0.016)}px 2px 2px`,
            overflow: "hidden",
            background: screenBackground,
          }}
        >
          {notch && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "13%",
                height: Math.max(14, Math.round(width * 0.025)),
                borderRadius: "0 0 10px 10px",
                background: "#060709",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
              }}
            >
              <span style={camLensStyle(Math.max(6, Math.round(width * 0.011)))} />
            </div>
          )}
          {children}
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          width: "68%",
          height: Math.max(4, Math.round(width * 0.006)),
          background: "#131418",
          borderRadius: "2px 2px 0 0",
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: "relative",
          width: "100%",
          height: baseHeight,
          borderRadius: `3px 3px ${Math.round(baseHeight * 0.72)}px ${Math.round(baseHeight * 0.72)}px`,
          background: baseBg,
          boxShadow:
            finish === "space-black"
              ? "inset 0 1px 0 rgba(255,255,255,0.22), 0 14px 28px -8px rgba(10,12,18,0.45)"
              : "inset 0 1px 0 #ffffff, 0 14px 28px -8px rgba(15,20,28,0.3)",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "13.5%",
            height: Math.max(4, Math.round(baseHeight * 0.34)),
            borderRadius: "0 0 8px 8px",
            background:
              finish === "space-black"
                ? "linear-gradient(#1f2127, #343840)"
                : "linear-gradient(#888c96, #aeb1bc)",
          }}
        />
      </div>
    </div>
  );
}

/**
 * Authentic Apple iPad Pro M4 frame (13-inch 281.6×215.5 mm or 11-inch 249.7×177.5 mm)
 * with ultra-slim uniform black glass bezel, crisp flat-edge aluminum chassis,
 * refined continuous corner radius, and landscape TrueDepth camera cluster.
 */
export function IPadProFrame({
  width = 880,
  model = "13-inch",
  orientation = "landscape",
  finish = "space-black",
  statusBar = true,
  statusTone = "dark",
  time = "9:41",
  date = "Tue Dec 30",
  screenBackground = "#ffffff",
  style,
  children,
}: {
  width?: number;
  model?: "13-inch" | "11-inch";
  orientation?: "portrait" | "landscape";
  finish?: "space-black" | "silver";
  statusBar?: boolean;
  statusTone?: "light" | "dark";
  time?: string;
  date?: string;
  screenBackground?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [shortMm, longMm] = model === "13-inch" ? [215.5, 281.6] : [177.5, 249.7];
  const ratio = orientation === "landscape" ? longMm / shortMm : shortMm / longMm;
  const longPx = orientation === "landscape" ? width : Math.round(width * (longMm / shortMm));

  // Real iPad Pro M4 proportions: ~8mm bezel on 281.6mm (~2.5%), ~13mm outer corner radius (~4.1%)
  const bezel = Math.max(9, Math.round(longPx * (model === "13-inch" ? 0.024 : 0.028)));
  const outerRadius = Math.max(16, Math.round(longPx * (model === "13-inch" ? 0.04 : 0.046)));
  const innerRadius = Math.max(10, outerRadius - bezel + 5);

  const ink = statusTone === "light" ? "rgba(255,255,255,0.92)" : "#14161A";
  const rimOuter =
    finish === "silver"
      ? "inset 0 0 0 1px rgba(214,218,226,0.95), inset 0 0 0 2.5px rgba(154,158,168,0.85)"
      : "inset 0 0 0 1px rgba(120,124,134,0.72), inset 0 0 0 2.5px rgba(42,44,50,0.92)";
  const keyBg =
    finish === "silver"
      ? "linear-gradient(90deg, #9da1ab, #e6e8ee 45%, #848891)"
      : "linear-gradient(90deg, #2b2d33, #666a73 45%, #202227)";
  const keyStyle: CSSProperties = {
    position: "absolute",
    background: keyBg,
    borderRadius: 1,
    pointerEvents: "none",
  };

  return (
    <div
      style={{
        position: "relative",
        width,
        aspectRatio: `${orientation === "landscape" ? longMm : shortMm} / ${orientation === "landscape" ? shortMm : longMm}`,
        padding: bezel,
        borderRadius: outerRadius,
        background: "#0B0C0F",
        boxSizing: "border-box",
        boxShadow: `${rimOuter}, 0 32px 64px -18px rgba(15,20,28,0.32), 0 6px 18px -4px rgba(15,20,28,0.12)`,
        ...style,
      }}
    >
      {/* Hardware buttons: Landscape (Power top-left side, Volume upper-left top) / Portrait (Power top-right, Volume upper-right side) */}
      {orientation === "landscape" ? (
        <>
          <span aria-hidden="true" style={{ ...keyStyle, left: -2, top: "8.5%", width: 2, height: "6.5%" }} />
          <span aria-hidden="true" style={{ ...keyStyle, top: -2, left: "7.5%", width: "4.6%", height: 2 }} />
          <span aria-hidden="true" style={{ ...keyStyle, top: -2, left: "13.2%", width: "4.6%", height: 2 }} />
        </>
      ) : (
        <>
          <span aria-hidden="true" style={{ ...keyStyle, top: -2, right: "8.5%", width: "6.5%", height: 2 }} />
          <span aria-hidden="true" style={{ ...keyStyle, right: -2, top: "7.5%", width: 2, height: "4.6%" }} />
          <span aria-hidden="true" style={{ ...keyStyle, right: -2, top: "13.2%", width: 2, height: "4.6%" }} />
        </>
      )}

      {/* Subtle landscape TrueDepth camera + ambient sensor embedded inside the slim black bezel */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: orientation === "landscape" ? "row" : "column",
          alignItems: "center",
          gap: Math.max(4, Math.round(bezel * 0.34)),
          ...(orientation === "landscape"
            ? { top: Math.round(bezel * 0.28), left: "50%", transform: "translateX(-50%)" }
            : { right: Math.round(bezel * 0.28), top: "50%", transform: "translateY(-50%)" }),
        }}
      >
        <span
          style={{
            width: Math.max(3, Math.round(bezel * 0.2)),
            height: Math.max(3, Math.round(bezel * 0.2)),
            borderRadius: "50%",
            background: "#1C1E24",
          }}
        />
        <span style={camLensStyle(Math.max(5, Math.round(bezel * 0.38)))} />
        <span
          style={{
            width: Math.max(3, Math.round(bezel * 0.2)),
            height: Math.max(3, Math.round(bezel * 0.2)),
            borderRadius: "50%",
            background: "#1C1E24",
          }}
        />
      </div>

      {/* Edge-to-edge Tandem OLED display */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: innerRadius,
          overflow: "hidden",
          background: screenBackground,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {statusBar && (
          <div
            aria-hidden="true"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "7px 20px 4px",
              fontSize: Math.max(11, Math.round(longPx * 0.0135)),
              fontWeight: 600,
              fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif",
              color: ink,
              flexShrink: 0,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span>{time}</span>
              {date && <span style={{ fontWeight: 500, opacity: 0.78 }}>{date}</span>}
            </span>
            <WifiAndBattery size={Math.max(10, Math.round(longPx * 0.012))} color={ink} showWifi={true} />
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden" }}>
          {children}
        </div>

        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            bottom: 7,
            transform: "translateX(-50%)",
            width: ratio > 1 ? "28%" : "36%",
            height: 4,
            borderRadius: 999,
            background: statusTone === "light" ? "rgba(255,255,255,0.42)" : "rgba(20,22,26,0.22)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}

/** Apple iPad mini (8.3", 195.4 × 134.8 mm proportion) frame with wider proportional bezel and rounder corners. */
export function IPadMiniFrame({
  width = 460,
  orientation = "portrait",
  statusBar = true,
  statusTone = "dark",
  time = "9:41",
  screenBackground = "#ffffff",
  style,
  children,
}: {
  width?: number;
  orientation?: "portrait" | "landscape";
  statusBar?: boolean;
  statusTone?: "light" | "dark";
  time?: string;
  screenBackground?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const bezel = Math.max(11, Math.round(width * 0.04));
  const outerRadius = Math.max(22, Math.round(width * 0.074));
  const innerRadius = Math.max(12, outerRadius - bezel + 2);
  const ink = statusTone === "light" ? "rgba(255,255,255,0.9)" : "#14161a";
  const keyStyle: CSSProperties = {
    position: "absolute",
    background: "linear-gradient(90deg, #6e7075, #cfd0d6 42%, #585a5e)",
    borderRadius: 1,
    pointerEvents: "none",
  };

  return (
    <div
      style={{
        position: "relative",
        width,
        aspectRatio: orientation === "portrait" ? "134.8 / 195.4" : "195.4 / 134.8",
        padding: bezel,
        borderRadius: outerRadius,
        background: "linear-gradient(135deg, #27292f 0%, #0e0f12 40%, #22242a 100%)",
        boxSizing: "border-box",
        boxShadow:
          "inset 0 0 0 1px rgba(190,192,198,0.75), inset 0 0 0 2px rgba(84,87,94,0.68), 0 24px 48px -12px rgba(15,20,28,0.34)",
        ...style,
      }}
    >
      <span aria-hidden="true" style={{ ...keyStyle, top: -2, right: "11%", width: "11%", height: 2 }} />
      <span aria-hidden="true" style={{ ...keyStyle, right: -2, top: "9%", width: 2, height: "6%" }} />
      <span aria-hidden="true" style={{ ...keyStyle, right: -2, top: "17%", width: 2, height: "6%" }} />
      <span
        aria-hidden="true"
        style={{
          ...camLensStyle(Math.max(5, Math.round(bezel * 0.44))),
          position: "absolute",
          ...(orientation === "landscape"
            ? { top: "50%", left: Math.round(bezel * 0.28), transform: "translateY(-50%)" }
            : { top: Math.round(bezel * 0.28), left: "50%", transform: "translateX(-50%)" }),
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: innerRadius,
          overflow: "hidden",
          background: screenBackground,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {statusBar && (
          <div
            aria-hidden="true"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 18px 4px",
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif",
              color: ink,
              flexShrink: 0,
            }}
          >
            <span>{time}</span>
            <WifiAndBattery size={11} color={ink} showWifi={true} />
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden" }}>
          {children}
        </div>

        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            bottom: 8,
            transform: "translateX(-50%)",
            width: "34%",
            height: 4,
            borderRadius: 999,
            background: statusTone === "light" ? "rgba(255,255,255,0.42)" : "rgba(20,22,26,0.22)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}

/** iPhone 16 Pro (71.5 × 149.6 mm proportion) frame with titanium buttons and Dynamic Island. */
export function IPhone16ProFrame({
  width = 300,
  statusBar = true,
  statusTone = "dark",
  time = "9:41",
  screenBackground = "#ffffff",
  style,
  children,
}: {
  width?: number;
  statusBar?: boolean;
  statusTone?: "light" | "dark";
  time?: string;
  screenBackground?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const bezel = Math.max(8, Math.round(width * 0.036));
  const outerRadius = Math.max(28, Math.round(width * 0.155));
  const innerRadius = Math.max(20, outerRadius - bezel + 1);
  const ink = statusTone === "light" ? "rgba(255,255,255,0.92)" : "#14161a";
  const keyStyle: CSSProperties = {
    position: "absolute",
    background: "linear-gradient(90deg, #6e7075, #cfd0d6 42%, #585a5e)",
    borderRadius: 1,
    pointerEvents: "none",
  };

  return (
    <div
      style={{
        position: "relative",
        width,
        aspectRatio: "71.5 / 149.6",
        padding: bezel,
        borderRadius: outerRadius,
        background: "#111215",
        boxSizing: "border-box",
        boxShadow:
          "inset 0 0 0 1px rgba(196,192,184,0.82), inset 0 0 0 2px rgba(96,94,90,0.74), 0 26px 52px -12px rgba(15,20,28,0.38)",
        ...style,
      }}
    >
      {/* Action, Volume Up/Down, Side, and Camera Control buttons */}
      <span aria-hidden="true" style={{ ...keyStyle, left: -2, top: "15.5%", width: 2, height: "4%" }} />
      <span aria-hidden="true" style={{ ...keyStyle, left: -2, top: "22.5%", width: 2, height: "7.2%" }} />
      <span aria-hidden="true" style={{ ...keyStyle, left: -2, top: "31.5%", width: 2, height: "7.2%" }} />
      <span aria-hidden="true" style={{ ...keyStyle, right: -2, top: "24.5%", width: 2, height: "10.5%" }} />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          right: -1.5,
          top: "70%",
          width: 1.5,
          height: "7.2%",
          borderRadius: 1,
          background: "linear-gradient(#8a867e, #26272a 18% 82%, #8a867e)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: innerRadius,
          overflow: "hidden",
          background: screenBackground,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {statusBar && (
          <div
            aria-hidden="true"
            style={{
              position: "relative",
              height: Math.max(34, Math.round(width * 0.14)),
              padding: `0 ${Math.round(width * 0.075)}px`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: Math.max(11, Math.round(width * 0.044)),
              fontWeight: 700,
              fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif",
              color: ink,
              flexShrink: 0,
            }}
          >
            <span>{time}</span>
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: "31%",
                height: Math.max(20, Math.round(width * 0.078)),
                borderRadius: 999,
                background: "#040406",
                boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: Math.max(6, Math.round(width * 0.025)),
                boxSizing: "border-box",
              }}
            >
              <span style={camLensStyle(Math.max(7, Math.round(width * 0.028)))} />
            </span>
            <WifiAndBattery
              size={Math.max(10, Math.round(width * 0.036))}
              color={ink}
              showSignal={false}
              showWifi={false}
            />
          </div>
        )}

        <div style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden" }}>
          {children}
        </div>

        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            bottom: 7,
            transform: "translateX(-50%)",
            width: "35%",
            height: 4,
            borderRadius: 999,
            background: statusTone === "light" ? "rgba(255,255,255,0.45)" : "rgba(20,22,26,0.22)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}
