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

function SignalAndBattery({
  size = 12,
  color = "currentColor",
  showSignal = true,
}: {
  size?: number;
  color?: string;
  showSignal?: boolean;
}) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.45), color }}>
      {showSignal && (
        <svg height={size} viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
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

/** iPad Pro (11" proportion) frame in portrait or landscape orientation. */
export function IPadProFrame({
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
  const bezel = Math.max(10, Math.round(width * 0.036));
  const outerRadius = Math.max(20, Math.round(width * 0.075));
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
        aspectRatio: orientation === "portrait" ? "177.5 / 249.7" : "249.7 / 177.5",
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
          ...camLensStyle(Math.max(5, Math.round(bezel * 0.48))),
          position: "absolute",
          ...(orientation === "landscape"
            ? { top: Math.round(bezel * 0.26), left: "50%", transform: "translateX(-50%)" }
            : { top: "50%", right: Math.round(bezel * 0.26), transform: "translateY(-50%)" }),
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
            <SignalAndBattery size={11} color={ink} />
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
            <SignalAndBattery size={Math.max(10, Math.round(width * 0.036))} color={ink} showSignal={false} />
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
