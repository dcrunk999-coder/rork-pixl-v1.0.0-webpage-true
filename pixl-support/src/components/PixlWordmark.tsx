import { useId } from "react";

import { PIXL_WORDMARK_PATH, PIXL_WORDMARK_VIEWBOX } from "@/lib/pixl-wordmark";

/**
 * "PIXL" in Quadrillion italic, drawn from outlines (the font file itself is
 * not licensed for websites). A stroke in the same colour thickens the
 * Semi-Bold letters to a bold weight.
 */
export function PixlWordmark({
  variant = "white",
  className,
  title = "PIXL",
}: {
  variant?: "white" | "gold";
  className?: string;
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  const paint = variant === "gold" ? `url(#${id}-gold)` : "#FFFFFF";
  const [, y, , h] = PIXL_WORDMARK_VIEWBOX.split(" ").map(Number);

  return (
    <svg viewBox={PIXL_WORDMARK_VIEWBOX} role="img" aria-label={title} className={className}>
      {variant === "gold" && (
        <defs>
          <linearGradient id={`${id}-gold`} x1="0" y1={y} x2="0" y2={y + h} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FBDB93" />
            <stop offset="0.55" stopColor="#EAAC3F" />
            <stop offset="1" stopColor="#C38525" />
          </linearGradient>
        </defs>
      )}
      <path
        d={PIXL_WORDMARK_PATH}
        fill={paint}
        stroke={paint}
        strokeWidth={22}
        strokeLinejoin="round"
      />
    </svg>
  );
}
