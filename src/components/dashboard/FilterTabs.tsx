/** Accessible horizontal tab filter bar for dashboard tables. */
export default function FilterTabs({
  options,
  filter,
  setFilter,
}: {
  options: string[];
  filter: string;
  setFilter: (filter: string) => void;
}) {
  return (
    <div className="filter-tabs" role="group" aria-label="Filter status">
      {options.map((option) => (
        <button
          key={option}
          aria-pressed={filter === option}
          className={filter === option ? "active" : ""}
          onClick={() => setFilter(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
