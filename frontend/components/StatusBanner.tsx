type StatusTone = 'neutral' | 'success' | 'error';

interface StatusBannerProps {
  message: string;
  tone: StatusTone;
}

const toneClasses: Record<StatusTone, string> = {
  neutral:
    'border border-[color:var(--surface-border)] bg-[var(--surface)] text-[var(--text-soft)]',
  success:
    'border border-emerald-200/70 bg-emerald-50/90 text-emerald-700',
  error:
    'border border-rose-200/70 bg-rose-50/90 text-rose-700'
};

export function StatusBanner({ message, tone }: StatusBannerProps) {
  return (
    <p
      className={`rounded-3xl px-4 py-3 text-sm leading-6 shadow-[0_16px_40px_rgba(8,15,23,0.08)] backdrop-blur ${toneClasses[tone]}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </p>
  );
}
