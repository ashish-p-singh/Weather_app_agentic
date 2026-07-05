import { ErrorState } from '@/components/ErrorState';
import { SavedLocationItem } from '@/components/SavedLocationItem';
import type { FavoriteCityItem } from '@/types/weather';
import { formatDateTime, getSearchLabel } from '@/services/formatters';

interface FavoriteCitiesPanelProps {
  items: FavoriteCityItem[];
  errorMessage: string | null;
  onLoadCity: (searchLabel: string) => void;
  onRemoveCity: (id: string) => void;
}

export function FavoriteCitiesPanel({
  items,
  errorMessage,
  onLoadCity,
  onRemoveCity
}: FavoriteCitiesPanelProps) {
  return (
    <section className="rounded-[2rem] border border-[color:var(--surface-border)] bg-[var(--surface)] p-5 shadow-[0_24px_70px_rgba(8,15,23,0.12)] backdrop-blur md:p-6">
      <div className="mb-6">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
          Pinned places
        </p>
        <h2 className="text-2xl font-bold md:text-3xl">Favorite cities</h2>
      </div>

      {errorMessage ? (
        <ErrorState title="Favorites unavailable" message={errorMessage} />
      ) : items.length > 0 ? (
        <div className="space-y-3">
          {items.map((item) => (
            <SavedLocationItem
              key={item._id}
              title={`${item.cityName}, ${item.country}`}
              meta={formatDateTime(item.addedAt, 'Saved')}
              primaryActionLabel="Load weather"
              secondaryActionLabel="Remove"
              onPrimaryAction={() => onLoadCity(getSearchLabel(item.cityName, item.country))}
              onSecondaryAction={() => onRemoveCity(item._id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-5 py-10 text-center">
          <p className="text-base font-semibold text-[var(--text-main)]">No favorite cities yet</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">
            Add any city after a weather search to keep it ready in MongoDB-backed favorites.
          </p>
        </div>
      )}
    </section>
  );
}
