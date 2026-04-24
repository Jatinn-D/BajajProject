/**
 * CycleIcon — custom hand-drawn digital pencil SVG
 * A circular arrow suggesting a loop / cycle.
 */
export default function CycleIcon({ className = '', size = 20 }) {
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
      {/* Arc — roughly 270° of a circle */}
      <path d="M 12 4 A 8 8 0 1 1 4.5 16" />
      {/* Arrowhead pointing along the arc */}
      <polyline points="2,13 4.5,16 7.5,14" />
    </svg>
  );
}
