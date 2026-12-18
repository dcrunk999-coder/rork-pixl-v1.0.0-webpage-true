import { useId } from "react";

import { PIXL_WORDMARK_PATH, PIXL_WORDMARK_VIEWBOX } from "@/lib/pixl-wordmark";
import { PRO_BASELINE, PRO_GLYPHS, PRO_HEIGHT, PRO_WIDTH } from "@/lib/pro-wordmark";

/**
 * The stacked lockup used in the header: gold "PIXL" with "Pro" (Pinyon Script
 * outlines) under its lower right, at the same relative place as in the lens —
 * 40% of PIXL's width, right-aligned with PIXL, with a gap of 3% of PIXL's
 * width below the letters. Each "Pro" letter fades with PIXL's exact gold from
 * its own top to the baseline; the path transform also applies to userSpaceOnUse
 * gradients, so those gradients are in glyph units.
 */
const [VB_X, VB_Y, VB_W, VB_H] = PIXL_WORDMARK_VIEWBOX.split(" ").map(Number);
const PIXL_INK_RIGHT = 2716;
const PIXL_INK_BOTTOM = 20;
const PRO_W = VB_W * 0.4;
const PRO_X = PIXL_INK_RIGHT - PRO_W;
const PRO_Y = PIXL_INK_BOTTOM + VB_W * 0.03;
const PRO_SCALE = PRO_W / PRO_WIDTH;
const TOTAL_H = PRO_Y + PRO_HEIGHT * PRO_SCALE - VB_Y;

export function PixlProWordmark({
  className,
  title = "PIXL Pro",
}: {
  className?: string;
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox={`${VB_X} ${VB_Y} ${VB_W} ${TOTAL_H}`}
      role="img"
      aria-label={title}
      className={className}
    >
      <defs>
        <linearGradient
          id={`${id}-pixl`}
          x1="0"
          y1={VB_Y}
          x2="0"
          y2={VB_Y + VB_H}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FBDB93" />
          <stop offset="0.55" stopColor="#EAAC3F" />
          <stop offset="1" stopColor="#C38525" />
        </linearGradient>
        {PRO_GLYPHS.map((g, i) => (
          <linearGradient
            key={i}
            id={`${id}-pro-${i}`}
            x1="0"
            y1={g.top}
            x2="0"
            y2={PRO_BASELINE}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#FBDB93" />
            <stop offset="0.55" stopColor="#EAAC3F" />
            <stop offset="1" stopColor="#C38525" />
          </linearGradient>
        ))}
      </defs>
      <path
        d={PIXL_WORDMARK_PATH}
        fill={`url(#${id}-pixl)`}
        stroke={`url(#${id}-pixl)`}
        strokeWidth={22}
        strokeLinejoin="round"
      />
      {PRO_GLYPHS.map((g, i) => (
        <path
          key={i}
          d={g.d}
          transform={`translate(${PRO_X} ${PRO_Y}) scale(${PRO_SCALE})`}
          fill={`url(#${id}-pro-${i})`}
          stroke={`url(#${id}-pro-${i})`}
          strokeWidth={36}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
