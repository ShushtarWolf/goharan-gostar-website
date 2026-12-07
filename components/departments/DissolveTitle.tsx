"use client";

/**
 * Bio title motion from dissolution.css:
 * particles + shimmer + soft dissolve pulse — whole joined Persian string,
 * never per-grapheme spans, never canvas streak melt.
 */

export default function DissolveTitle({
  text,
  active,
}: {
  text: string;
  active: boolean;
}) {
  const lines = text.trim().split(/\s+/).filter(Boolean);

  return (
    <span
      data-slot="title"
      data-text="dissolve"
      data-active={active ? "true" : "false"}
      className={`portal-dissolve-stack dissolve-particles ${active ? "is-dissolving" : ""}`}
      aria-label={text}
    >
      {lines.map((line) => (
        <span
          key={line}
          data-dissolve="root"
          className={`portal-dissolve ${active ? "dissolve-shimmer" : ""}`}
        >
          <span
            className={`portal-dissolve__face ${active ? "dissolve-pulse" : ""}`}
            data-dissolve="face"
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
