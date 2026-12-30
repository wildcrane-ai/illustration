import type { CSSProperties, ReactNode } from "react";

export type XMediaItem = {
  src: string;
  alt?: string;
  type?: "image" | "video";
  duration?: string;
};

export type XQuotedPost = {
  author: string;
  handle: string;
  avatarUrl?: string;
  verified?: boolean;
  age?: string;
  text: string;
  media?: XMediaItem | XMediaItem[] | ReactNode;
};

export type XPostMetrics = {
  replies?: string;
  reposts?: string;
  likes?: string;
  bookmarks?: string;
  views?: string;
};

const X_FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";

function VerifiedBadge({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#1D9BF0"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "inline-block" }}
    >
      <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
    </svg>
  );
}

function GrokIcon({ color, size = 19 }: { color: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 33 32"
      fill={color}
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <path d="M12.745 20.54l10.97-8.19c.539-.4 1.307-.244 1.564.38 1.349 3.288.746 7.241-1.938 9.955-2.683 2.714-6.417 3.31-9.83 1.954l-3.728 1.745c5.347 3.697 11.84 2.782 15.898-1.324 3.219-3.255 4.216-7.692 3.284-11.693l.008.009c-1.351-5.878.332-8.227 3.782-13.031L33 0l-4.54 4.59v-.014L12.743 20.544m-2.263 1.987c-3.837-3.707-3.175-9.446.1-12.755 2.42-2.449 6.388-3.448 9.852-1.979l3.72-1.737c-.67-.49-1.53-1.017-2.515-1.387-4.455-1.854-9.789-.931-13.41 2.728-3.483 3.523-4.579 8.94-2.697 13.561 1.405 3.454-.899 5.898-3.22 8.364C1.49 30.2.666 31.074 0 32l10.478-9.466" />
    </svg>
  );
}

function MoreDotsIcon({ color, size = 19 }: { color: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <path d="M3 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm9 2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm7 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
    </svg>
  );
}

function isMediaItem(v: unknown): v is XMediaItem {
  return Boolean(v && typeof v === "object" && "src" in v && typeof (v as XMediaItem).src === "string");
}

function renderMediaBlock(
  media: XMediaItem | XMediaItem[] | ReactNode | undefined,
  opts: { dark: boolean; compact?: boolean },
): ReactNode {
  if (!media) return null;
  const mediaBorder = opts.dark ? "rgba(255,255,255,0.16)" : "rgba(15,20,25,0.12)";
  const mediaBg = opts.dark ? "#16181C" : "#F7F9F9";
  const dividerBg = opts.dark ? "#000000" : "#FFFFFF";
  const radius = opts.compact ? 12 : 16;
  const maxSingleH = opts.compact ? 340 : 516;

  const list = Array.isArray(media)
    ? media.filter(isMediaItem).slice(0, 4)
    : isMediaItem(media)
      ? [media]
      : null;

  if (!list) {
    return (
      <div
        style={{
          marginTop: opts.compact ? 8 : 12,
          borderRadius: radius,
          overflow: "hidden",
          border: `1px solid ${mediaBorder}`,
          background: mediaBg,
        }}
      >
        {media as ReactNode}
      </div>
    );
  }
  if (list.length === 0) return null;

  const renderOverlay = (item: XMediaItem, isGrid: boolean) => {
    const isVideo = item.type === "video" || Boolean(item.duration);
    const playSize = isGrid || opts.compact ? 46 : 58;
    const playIconSize = isGrid || opts.compact ? 19 : 24;
    return (
      <>
        {isVideo && (
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: playSize,
              height: playSize,
              borderRadius: 9999,
              background: "#1D9BF0",
              border: `${isGrid || opts.compact ? 3 : 3.5}px solid #FFFFFF`,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 12px rgba(0,0,0,0.35)",
            }}
          >
            <svg width={playIconSize} height={playIconSize} viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.3 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L7.82 4.29A1 1 0 0 0 6.3 5.14z" />
            </svg>
          </span>
        )}
        {(item.duration || item.alt) && (
          <div
            style={{
              position: "absolute",
              left: 10,
              bottom: 10,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {item.duration && (
              <span
                style={{
                  background: "rgba(15,20,25,0.77)",
                  color: "#FFFFFF",
                  fontSize: 11.5,
                  fontWeight: 700,
                  lineHeight: "16px",
                  padding: "2px 6px",
                  borderRadius: 4,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {item.duration}
              </span>
            )}
            {item.alt && (
              <span
                style={{
                  background: "rgba(15,20,25,0.77)",
                  color: "#FFFFFF",
                  fontSize: 11.5,
                  fontWeight: 700,
                  lineHeight: "16px",
                  letterSpacing: "0.03em",
                  padding: "2px 6px",
                  borderRadius: 4,
                }}
              >
                ALT
              </span>
            )}
          </div>
        )}
      </>
    );
  };

  if (list.length === 1) {
    const single = list[0];
    return (
      <div
        style={{
          position: "relative",
          marginTop: opts.compact ? 8 : 12,
          borderRadius: radius,
          overflow: "hidden",
          border: `1px solid ${mediaBorder}`,
          background: mediaBg,
        }}
      >
        <img
          src={single.src}
          alt={single.alt ?? ""}
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            maxHeight: maxSingleH,
            objectFit: "cover",
          }}
        />
        {renderOverlay(single, false)}
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: opts.compact ? 8 : 12,
        borderRadius: radius,
        overflow: "hidden",
        border: `1px solid ${mediaBorder}`,
        background: dividerBg,
        display: "grid",
        gap: 2,
        width: "100%",
        aspectRatio: "16 / 9",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: list.length === 2 ? "1fr" : "1fr 1fr",
      }}
    >
      {list.map((item, idx) => (
        <div
          key={idx}
          style={{
            position: "relative",
            overflow: "hidden",
            minWidth: 0,
            minHeight: 0,
            background: mediaBg,
            ...(list.length === 3 && idx === 0 ? { gridRow: "1 / span 2" } : null),
          }}
        >
          <img
            src={item.src}
            alt={item.alt ?? ""}
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          {renderOverlay(item, true)}
        </div>
      ))}
    </div>
  );
}

/**
 * 1:1 faithful X (Twitter) post frame matching live x.com desktop web measurements
 * and W-2404 x-sheet.html multi-media / quote geometry.
 *
 * - `variant="detail"` (default): 598px X Post Detail view (40px avatar + stacked 15px name/handle,
 *   Grok + More icons, full-width 17px/24px body, nested quote card, 15px timestamp/views row,
 *   and 48px 5-icon action bar framed by 1px #EFF3F4 dividers).
 * - `variant="feed"`: X Timeline view (40px left column with optional thread line, single-line
 *   author/handle/age header, 15px/20px body, and compact action bar).
 */
export function XPostCard({
  author,
  handle,
  avatarUrl,
  verified = false,
  age,
  timestamp,
  body,
  quote,
  media,
  metrics,
  variant = "detail",
  showGrok = true,
  showActions = true,
  threadLine = false,
  theme = "light",
  style,
}: {
  author: string;
  handle: string;
  avatarUrl?: string;
  verified?: boolean;
  age?: string;
  timestamp?: string;
  body: ReactNode;
  quote?: XQuotedPost;
  media?: XMediaItem | XMediaItem[] | ReactNode;
  metrics?: XPostMetrics;
  variant?: "detail" | "feed";
  showGrok?: boolean;
  showActions?: boolean;
  threadLine?: boolean;
  theme?: "light" | "dark";
  style?: CSSProperties;
}) {
  const dark = theme === "dark";
  const bg = dark ? "#000000" : "#FFFFFF";
  const ink = dark ? "#E7E9EA" : "#0F1419";
  const muted = dark ? "#71767B" : "#536471";
  const hairline = dark ? "#2F3336" : "#EFF3F4";
  const cardBorder = dark ? "#2F3336" : "#CFD9DE";
  const avatarRing = dark ? "rgba(255,255,255,0.14)" : "rgba(15,20,25,0.08)";
  const handleText = handle.startsWith("@") ? handle : `@${handle}`;
  const initial = (author.trim()[0] || handleText[1] || "X").toUpperCase();
  const timeText = timestamp ?? age;

  const avatarEl = (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 9999,
        overflow: "hidden",
        background: avatarUrl ? (dark ? "#16181C" : "#FFFFFF") : dark ? "#2F3336" : "#0F1419",
        boxShadow: `inset 0 0 0 1px ${avatarRing}`,
        color: "#FFFFFF",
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
  );

  const quoteEl = quote ? (
    <div
      style={{
        marginTop: 12,
        padding: 12,
        borderRadius: 16,
        border: `1px solid ${cardBorder}`,
        background: bg,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          lineHeight: "18px",
          minWidth: 0,
        }}
      >
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: 9999,
            overflow: "hidden",
            background: quote.avatarUrl ? (dark ? "#16181C" : "#FFFFFF") : dark ? "#2F3336" : "#CFD9DE",
            boxShadow: `inset 0 0 0 1px ${avatarRing}`,
            color: ink,
            fontSize: 9.5,
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {quote.avatarUrl ? (
            <img
              src={quote.avatarUrl}
              alt={quote.author}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            (quote.author.trim()[0] || "X").toUpperCase()
          )}
        </span>
        <span style={{ fontSize: 14, fontWeight: 700, color: ink, marginLeft: 1 }}>{quote.author}</span>
        {quote.verified && <VerifiedBadge size={16} />}
        <span style={{ fontSize: 14, color: muted }}>
          {quote.handle.startsWith("@") ? quote.handle : `@${quote.handle}`}
        </span>
        {quote.age && (
          <>
            <span style={{ fontSize: 14, color: muted }}>·</span>
            <span style={{ fontSize: 14, color: muted }}>{quote.age}</span>
          </>
        )}
      </div>
      <div
        style={{
          marginTop: 4,
          fontSize: 15,
          lineHeight: "20px",
          color: ink,
          whiteSpace: "pre-wrap",
          overflowWrap: "break-word",
        }}
      >
        {quote.text}
      </div>
      {renderMediaBlock(quote.media, { dark, compact: true })}
    </div>
  ) : null;

  const actionIcons = (iconSize: number) => (
    <>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z" />
        </svg>
        {metrics?.replies ? <span>{metrics.replies}</span> : null}
      </span>

      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z" />
        </svg>
        {metrics?.reposts ? <span>{metrics.reposts}</span> : null}
      </span>

      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z" />
        </svg>
        {metrics?.likes ? <span>{metrics.likes}</span> : null}
      </span>

      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5zM6.5 4c-.276 0-.5.22-.5.5v14.56l6-4.29 6 4.29V4.5c0-.28-.224-.5-.5-.5h-11z" />
        </svg>
        {metrics?.bookmarks ? <span>{metrics.bookmarks}</span> : null}
      </span>

      <span style={{ display: "inline-flex", alignItems: "center" }}>
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z" />
        </svg>
      </span>
    </>
  );

  if (variant === "feed") {
    return (
      <article
        style={{
          width: "100%",
          maxWidth: 598,
          padding: "12px 16px",
          background: bg,
          color: ink,
          boxSizing: "border-box",
          fontFamily: X_FONT,
          fontSize: 15,
          lineHeight: "20px",
          display: "flex",
          alignItems: "stretch",
          ...style,
        }}
      >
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
          {avatarEl}
          {threadLine && (
            <div
              aria-hidden="true"
              style={{
                width: 2,
                flex: 1,
                minHeight: 12,
                marginTop: 4,
                background: cardBorder,
                borderRadius: 1,
              }}
            />
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 20 }}>
            <div style={{ display: "flex", alignItems: "center", minWidth: 0, lineHeight: "20px" }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: ink, whiteSpace: "nowrap" }}>{author}</span>
              {verified && (
                <span style={{ marginLeft: 3, display: "inline-flex", alignItems: "center" }}>
                  <VerifiedBadge size={18} />
                </span>
              )}
              <span style={{ fontSize: 15, color: muted, marginLeft: 4, whiteSpace: "nowrap" }}>{handleText}</span>
              {age && (
                <>
                  <span style={{ fontSize: 15, color: muted, margin: "0 4px" }}>·</span>
                  <span style={{ fontSize: 15, color: muted, whiteSpace: "nowrap" }}>{age}</span>
                </>
              )}
            </div>
            <MoreDotsIcon color={muted} size={18} />
          </div>

          <div
            style={{
              marginTop: 3,
              fontSize: 15,
              lineHeight: "20px",
              whiteSpace: "pre-wrap",
              overflowWrap: "break-word",
              color: ink,
            }}
          >
            {body}
          </div>

          {renderMediaBlock(media, { dark })}
          {quoteEl}

          {showActions && (
            <div
              aria-hidden="true"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 12,
                color: muted,
                fontSize: 13,
                lineHeight: "16px",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {actionIcons(18.75)}
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      style={{
        width: "100%",
        maxWidth: 598,
        padding: "12px 16px 0",
        background: bg,
        color: ink,
        boxSizing: "border-box",
        fontFamily: X_FONT,
        WebkitFontSmoothing: "antialiased",
        ...style,
      }}
    >
      {/* 1:1 X Post Detail header: 40px avatar + stacked 15px bold name & muted @handle + Grok & More icons */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          {avatarEl}
          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  lineHeight: "20px",
                  color: ink,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {author}
              </span>
              {verified && <VerifiedBadge size={18} />}
            </div>
            <span
              style={{
                fontSize: 15,
                fontWeight: 400,
                lineHeight: "20px",
                color: muted,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {handleText}
            </span>
          </div>
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
          {showGrok && <GrokIcon color={muted} size={19} />}
          <MoreDotsIcon color={muted} size={19} />
        </div>
      </div>

      {/* 1:1 X Post Detail body: full-width 17px / 24px */}
      <div
        style={{
          marginTop: 12,
          fontSize: 17,
          lineHeight: "24px",
          fontWeight: 400,
          whiteSpace: "pre-wrap",
          overflowWrap: "break-word",
          color: ink,
        }}
      >
        {body}
      </div>

      {renderMediaBlock(media, { dark })}
      {quoteEl}

      {/* 1:1 X Post Detail timestamp & Views metadata row (15px / 20px, 16px vertical rhythm) */}
      {(timeText || metrics?.views) && (
        <div
          style={{
            marginTop: 16,
            marginBottom: 16,
            fontSize: 15,
            lineHeight: "20px",
            color: muted,
            display: "flex",
            alignItems: "center",
            gap: 4,
            flexWrap: "wrap",
          }}
        >
          {timeText && <span>{timeText}</span>}
          {timeText && metrics?.views && <span>·</span>}
          {metrics?.views && (
            <span>
              <strong style={{ color: ink, fontWeight: 700 }}>{metrics.views}</strong> Views
            </span>
          )}
        </div>
      )}

      {/* 1:1 X Post Detail 48px 5-icon action bar (22.5px icons framed by 1px #EFF3F4 dividers) */}
      {showActions && (
        <div
          aria-hidden="true"
          style={{
            height: 48,
            padding: "0 4px",
            borderTop: `1px solid ${hairline}`,
            borderBottom: `1px solid ${hairline}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: muted,
            fontSize: 13,
            lineHeight: "16px",
            fontVariantNumeric: "tabular-nums",
            boxSizing: "border-box",
          }}
        >
          {actionIcons(22.5)}
        </div>
      )}
    </article>
  );
}
