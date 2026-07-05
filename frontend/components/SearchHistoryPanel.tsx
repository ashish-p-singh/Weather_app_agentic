import { ErrorState } from '@/components/ErrorState';
import { SavedLocationItem } from '@/components/SavedLocationItem';
import type { SearchHistoryItem } from '@/types/weather';
import { formatDateTime, getSearchLabel } from '@/services/formatters';

interface SearchHistoryPanelProps {
  items: SearchHistoryItem[];
  errorMessage: string | null;
  onSearchAgain: (searchLabel: string) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
}

export function SearchHistoryPanel({
  items,
  errorMessage,
  onSearchAgain,
  onDeleteItem,
  onClearAll
}: SearchHistoryPanelProps) {
  return (
    <section className="rounded-[2rem] border border-[color:var(--surface-border)] bg-[var(--surface)] p-5 shadow-[0_24px_70px_rgba(8,15,23,0.12)] backdrop-blur md:p-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
            Saved activity
          </p>
          <h2 className="text-2xl font-bold md:text-3xl">Recent searches</h2>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          disabled={items.length === 0}
          className="self-start rounded-full border border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold text-[var(--accent-strong)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Clear all
        </button>
      </div>

      {errorMessage ? (
        <ErrorState title="History unavailable" message={errorMessage} />
      ) : items.length > 0 ? (
        <div className="space-y-3">
          {items.map((item) => (
            <SavedLocationItem
              key={item._id}
              title={`${item.cityName}, ${item.country}`}
              meta={formatDateTime(item.searchedAt, 'Last searched')}
              primaryActionLabel="Search again"
              secondaryActionLabel="Delete"
              onPrimaryAction={() => onSearchAgain(getSearchLabel(item.cityName, item.country))}
              onSecondaryAction={() => onDeleteItem(item._id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-5 py-10 text-center">
          <p className="text-base font-semibold text-[var(--text-main)]">No recent searches yet</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">
            Successful searches from the Express backend will appear here and can be reloaded with one click.
          </p>
        </div>
      )}
    </section>
  );
}
