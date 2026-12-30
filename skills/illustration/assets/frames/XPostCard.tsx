import type { CSSProperties, ReactNode } from "react";

export type XQuotedPost = {
  author: string;
  handle: string;
  avatarUrl?: string;
  age?: string;
  text: string;
};

export type XPostMetrics = {
  replies?: string;
  reposts?: string;
  likes?: string;
  views?: string;
};

function VerifiedBadge() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="#1d9bf0"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "inline-block" }}
    >
      <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
    </svg>
  );
}

/** Clean X / Twitter post card for social quote excerpts and evidence visuals. */
export function XPostCard({
  author,
  handle,
  avatarUrl,
  verified = false,
  age,
  body,
  quote,
  media,
  metrics,
  theme = "light",
  threadLine = false,
  style,
}: {
  author: string;
  handle: string;
  avatarUrl?: string;
  verified?: boolean;
  age?: string;
  body: ReactNode;
  quote?: XQuotedPost;
  media?: ReactNode;
  metrics?: XPostMetrics;
  theme?: "light" | "dark";
  threadLine?: boolean;
  style?: CSSProperties;
}) {
  const dark = theme === "dark";
  const bg = dark ? "#000000" : "#ffffff";
  const ink = dark ? "#e7e9ea" : "#0f1419";
  const muted = dark ? "#71767b" : "#536471";
  const border = dark ? "#2f3336" : "#cfd9de";
  const handleText = handle.startsWith("@") ? handle : `@${handle}`;
  const initial = (author.trim()[0] || handleText[1] || "X").toUpperCase();

  return (
    <article
      style={{
        width: "100%",
        maxWidth: 600,
        padding: "16px 18px",
        borderRadius: 16,
        background: bg,
        color: ink,
        border: `1px solid ${border}`,
        boxSizing: "border-box",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        fontSize: 15,
        lineHeight: "21px",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "stretch" }}>
        <div
          style={{
            width: 40,
            marginRight: 12,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 9999,
              overflow: "hidden",
              background: dark ? "#2f3336" : "#0f1419",
              color: "#ffffff",
              fontSize: 15,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={author}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : (
              initial
            )}
          </div>
          {threadLine && (
            <div
              aria-hidden="true"
              style={{
                width: 2,
                flex: 1,
                minHeight: 16,
                marginTop: 4,
                background: border,
                borderRadius: 1,
              }}
            />
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
            <span style={{ fontWeight: 700, color: ink }}>{author}</span>
            {verified && <VerifiedBadge />}
            <span style={{ color: muted }}>{handleText}</span>
            {age && (
              <>
                <span style={{ color: muted }}>·</span>
                <span style={{ color: muted }}>{age}</span>
              </>
            )}
          </div>

          <div
            style={{
              marginTop: 4,
              whiteSpace: "pre-wrap",
              overflowWrap: "break-word",
              color: ink,
            }}
          >
            {body}
          </div>

          {media && (
            <div
              style={{
                marginTop: 10,
                borderRadius: 14,
                overflow: "hidden",
                border: `1px solid ${border}`,
              }}
            >
              {media}
            </div>
          )}

          {quote && (
            <div
              style={{
                marginTop: 10,
                padding: "10px 12px",
                borderRadius: 14,
                border: `1px solid ${border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13.5 }}>
                <span style={{ fontWeight: 700 }}>{quote.author}</span>
                <span style={{ color: muted }}>
                  {quote.handle.startsWith("@") ? quote.handle : `@${quote.handle}`}
                </span>
                {quote.age && <span style={{ color: muted }}>· {quote.age}</span>}
              </div>
              <div style={{ marginTop: 4, fontSize: 14, lineHeight: "19.5px", whiteSpace: "pre-wrap" }}>
                {quote.text}
              </div>
            </div>
          )}

          {metrics && (
            <div
              aria-hidden="true"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                maxWidth: 420,
                marginTop: 12,
                color: muted,
                fontSize: 13,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z" />
                </svg>
                {metrics.replies ?? ""}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z" />
                </svg>
                {metrics.reposts ?? ""}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z" />
                </svg>
                {metrics.likes ?? ""}
              </span>
              {metrics.views && <span>{metrics.views}</span>}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
