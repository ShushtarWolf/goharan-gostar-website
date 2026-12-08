"use client";

/**
 * Bio department title — plain joined Persian (all dissolve effects off).
 */

export default function DissolveTitle({
  text,
}: {
  text: string;
  active?: boolean;
}) {
  const lines = text.trim().split(/\s+/).filter(Boolean);

  return (
    <span
      data-slot="title"
      data-text="dissolve"
      className="portal-dissolve-stack"
      aria-label={text}
    >
      {lines.map((line) => (
        <span key={line} data-dissolve="root" className="portal-dissolve">
          <span className="portal-dissolve__face" data-dissolve="face">
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
