/**
 * ErrorBanner.jsx — light minimal theme
 */
import WarningIcon from './icons/WarningIcon';

export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null;
  return (
    <div
      id="error-banner"
      className="rounded-xl p-4 flex items-start gap-3 animate-fade-in"
      style={{ background: '#fef2f2', border: '1px solid #fecaca' }}
      role="alert"
    >
      <WarningIcon className="shrink-0 mt-0.5" size={15} style={{ color: '#dc2626' }} />
      <div className="flex-1 min-w-0">
        <p className="text-xs tracking-widest uppercase mb-0.5" style={{ color: '#dc2626' }}>Error</p>
        <p className="text-sm" style={{ color: '#7f1d1d' }}>{message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="text-lg leading-none transition-opacity hover:opacity-60 shrink-0"
        style={{ color: '#dc2626' }}
        aria-label="Dismiss"
      >×</button>
    </div>
  );
}
