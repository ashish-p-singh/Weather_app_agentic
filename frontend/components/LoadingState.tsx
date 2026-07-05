interface LoadingStateProps {
  title: string;
  description: string;
}

export function LoadingState({ title, description }: LoadingStateProps) {
  return (
    <div className="rounded-[1.75rem] border border-[color:var(--surface-border)] bg-[var(--surface-strong)] p-5 shadow-[0_20px_60px_rgba(8,15,23,0.12)]">
      <div className="flex items-center gap-4">
        <div
          className="spinner-border"
          role="status"
          aria-hidden="true"
          style={{ color: 'var(--accent)' }}
        />
        <div>
          <p className="mb-1 text-base font-semibold text-[var(--text-main)]">{title}</p>
          <p className="mb-0 text-sm leading-6 text-[var(--text-soft)]">{description}</p>
        </div>
      </div>
    </div>
  );
}
