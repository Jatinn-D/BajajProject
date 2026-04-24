/**
 * CheckIcon — custom hand-drawn digital pencil SVG
 * A simple tick / checkmark stroke.
 */
export default function CheckIcon({ className = '', size = 20 }) {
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
      {/* Tick stroke */}
      <polyline points="4,13 9,18 20,7" />
    </svg>
  );
}
