/** Coffee bean drawing, coloured to suit its card. */
export function Bean({ body, shade, light, className }) {
  return (
    <svg viewBox="0 0 160 190" className={className} aria-hidden="true">
      <g transform="rotate(24 80 95)">
        <ellipse cx="80" cy="95" rx="58" ry="84" fill={body} />
        <path d="M100 16C150 40 156 150 92 178C130 130 128 60 100 16Z" fill={shade} opacity=".5" />
        <path d="M42 48C30 80 32 112 44 138" fill="none" stroke={light} strokeWidth="9" strokeLinecap="round" />
        <path d="M88 11C52 62 112 122 72 178" fill="none" stroke={shade} strokeWidth="9" />
      </g>
    </svg>
  );
}
