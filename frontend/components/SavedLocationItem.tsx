interface SavedLocationItemProps {
  title: string;
  meta: string;
  primaryActionLabel: string;
  secondaryActionLabel: string;
  onPrimaryAction: () => void;
  onSecondaryAction: () => void;
}

export function SavedLocationItem({
  title,
  meta,
  primaryActionLabel,
  secondaryActionLabel,
  onPrimaryAction,
  onSecondaryAction
}: SavedLocationItemProps) {
  return (
    <article className="grid gap-4 rounded-[1.5rem] border border-[color:var(--surface-border)] bg-[var(--surface-strong)] p-4 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
      <div>
        <h3 className="text-base font-bold text-[var(--text-main)]">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">{meta}</p>
      </div>

      <div className="flex flex-wrap gap-2 xl:justify-end">
        <button
          type="button"
          onClick={onPrimaryAction}
          className="rounded-full border border-[color:var(--surface-border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--accent-strong)] transition hover:-translate-y-0.5"
        >
          {primaryActionLabel}
        </button>
        <button
          type="button"
          onClick={onSecondaryAction}
          className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:-translate-y-0.5"
        >
          {secondaryActionLabel}
        </button>
      </div>
    </article>
  );
}
