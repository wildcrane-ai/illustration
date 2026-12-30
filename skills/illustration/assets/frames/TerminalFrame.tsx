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
    bg: "#111318",
    ink: "#e6eaf2",
    prompt: "#7dd3fc",
    command: "#f8fafc",
    success: "#4ade80",
    warn: "#fbbf24",
    error: "#f87171",
    dim: "#7c8596",
    highlightBg: "rgba(125, 211, 252, 0.12)",
    highlightBorder: "#38bdf8",
  },
  light: {
    bg: "#fbfbfa",
    ink: "#1e232b",
    prompt: "#0369a1",
    command: "#0f172a",
    success: "#15803d",
    warn: "#b45309",
    error: "#b91c1c",
    dim: "#6b7280",
    highlightBg: "rgba(3, 105, 161, 0.08)",
    highlightBorder: "#0284c7",
  },
} as const;

/** Responsive macOS terminal frame for crisp CLI commands, logs, and diffs. */
export function TerminalFrame({
  title = "zsh — workspace",
  theme = "dark",
  lines,
  fontSize = 13.5,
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
        padding: "16px 20px 20px",
        fontFamily:
          "'SF Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        fontSize,
        lineHeight: 1.65,
        color: p.ink,
      }}
    >
      {lines ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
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
                  padding: line.highlight ? "2px 10px" : "0 10px",
                  margin: "0 -10px",
                  borderRadius: 6,
                  background: line.highlight ? p.highlightBg : "transparent",
                  borderLeft: line.highlight
                    ? `2.5px solid ${p.highlightBorder}`
                    : "2.5px solid transparent",
                  color,
                  fontWeight: kind === "command" ? 600 : 400,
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
