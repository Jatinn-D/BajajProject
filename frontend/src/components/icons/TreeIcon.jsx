/**
 * TreeIcon — custom hand-drawn digital pencil SVG
 * Represents a branching tree structure.
 * Stroke-based, rounded linecaps, sketch aesthetic.
 */
export default function TreeIcon({ className = '', size = 20 }) {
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
      {/* Trunk */}
      <line x1="12" y1="20" x2="12" y2="12" />
      {/* Root horizontal bar */}
      <line x1="8"  y1="20" x2="16" y2="20" />
      {/* Left branch */}
      <line x1="12" y1="12" x2="6"  y2="7" />
      {/* Right branch */}
      <line x1="12" y1="12" x2="18" y2="7" />
      {/* Left leaf nodes */}
      <circle cx="5"  cy="5.5" r="1.5" />
      {/* Right leaf nodes */}
      <circle cx="19" cy="5.5" r="1.5" />
      {/* Centre node */}
      <circle cx="12" cy="12" r="1.5" />
      {/* Sub-branch from left */}
      <line x1="6" y1="7" x2="4" y2="11" />
      <circle cx="3.5" cy="12.5" r="1.2" />
    </svg>
  );
}
