import type { CSSProperties, ReactNode } from "react";
import { MacWindowFrame } from "./MacWindowFrame";

export type TerminalLine = {
  kind?: "command" | "output" | "success" | "warn" | "error" | "dim";
  prompt?: string;
  text: string;
  highlight?: boolean;
};

const PALETTES = {
  dark: {
    bg: "#121316",
    ink: "#E6EAF2",
    prompt: "#7DD3FC",
    command: "#F8FAFC",
    success: "#4ADE80",
    warn: "#FBBF24",
    error: "#F87171",
    dim: "#7C8596",
    highlightBg: "rgba(255, 255, 255, 0.08)",
  },
  light: {
    bg: "#FBFBFA",
    ink: "#1E232B",
    prompt: "#0369A1",
    command: "#0F172A",
    success: "#15803D",
    warn: "#B45309",
    error: "#B91C1C",
    dim: "#6B7280",
    highlightBg: "rgba(15, 23, 42, 0.06)",
  },
} as const;

/** Responsive macOS terminal frame for crisp CLI commands, logs, and diffs. */
export function TerminalFrame({
  title = "zsh — workspace",
  theme = "dark",
  lines,
  fontSize = 14,
  style,
  children,
}: {
  title?: string;
  theme?: "dark" | "light";
  lines?: TerminalLine[];
  fontSize?: number;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const p = PALETTES[theme];

  return (
    <MacWindowFrame
      title={title}
      theme={theme}
      style={style}
      bodyStyle={{
        background: p.bg,
        padding: "18px 22px 22px",
        fontFamily:
          "'SF Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        fontSize,
        lineHeight: 1.68,
        color: p.ink,
      }}
    >
      {lines ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {lines.map((line, i) => {
            const kind = line.kind ?? "output";
            const color =
              kind === "command"
                ? p.command
                : kind === "success"
                  ? p.success
                  : kind === "warn"
                    ? p.warn
                    : kind === "error"
                      ? p.error
                      : kind === "dim"
                        ? p.dim
                        : p.ink;
            return (
              <div
                key={i}
                style={{
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  padding: line.highlight ? "3px 10px" : "0 10px",
                  margin: "0 -10px",
                  borderRadius: 6,
                  background: line.highlight ? p.highlightBg : "transparent",
                  color,
                  fontWeight: kind === "command" || line.highlight ? 600 : 400,
                }}
              >
                {kind === "command" && (
                  <span style={{ color: p.prompt, marginRight: 8 }}>
                    {line.prompt ?? "$"}
                  </span>
                )}
                {line.text}
              </div>
            );
          })}
        </div>
      ) : (
        children
      )}
    </MacWindowFrame>
  );
}
