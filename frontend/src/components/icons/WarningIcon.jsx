/**
 * WarningIcon — custom hand-drawn digital pencil SVG
 * A sketch-style triangle with an exclamation mark.
 */
export default function WarningIcon({ className = '', size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Triangle outline — slightly imperfect for hand-drawn feel */}
      <path d="M12 3 L21.5 20 Q21.7 20.5 21 21 H3 Q2.3 20.5 2.5 20 Z" />
      {/* Exclamation stem */}
      <line x1="12" y1="10" x2="12" y2="15" />
      {/* Exclamation dot */}
      <circle cx="12" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
