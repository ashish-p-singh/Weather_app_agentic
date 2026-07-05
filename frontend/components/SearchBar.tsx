interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export function SearchBar({ value, onChange, onSubmit, isLoading }: SearchBarProps) {
  return (
    <form
      className="grid gap-3 rounded-[2rem] border border-[color:var(--surface-border)] bg-[var(--surface)] p-4 shadow-[0_22px_70px_rgba(8,15,23,0.16)] backdrop-blur xl:grid-cols-[minmax(0,1fr)_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      noValidate
    >
      <label className="sr-only" htmlFor="city-input">
        Search for a city
      </label>
      <input
        id="city-input"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by city name"
        autoComplete="off"
        className="min-w-0 rounded-[1.25rem] border border-white/20 bg-[var(--surface-strong)] px-4 py-4 text-base text-[var(--text-main)] outline-none transition focus:border-transparent focus:ring-2 focus:ring-[var(--accent)]"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-[1.25rem] px-5 py-4 text-sm font-bold tracking-[0.02em] text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
        style={{
          background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))'
        }}
      >
        {isLoading ? 'Loading...' : 'Search Weather'}
      </button>
    </form>
  );
}
