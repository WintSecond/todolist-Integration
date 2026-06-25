const filters = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'В работе' },
  { key: 'completed', label: 'Готово' },
]

export default function FilterBar({ current, onChange, counts }) {
  return (
    <div className="filter-bar" role="tablist" aria-label="Фильтр задач">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={current === key}
          className={`filter-bar__btn ${current === key ? 'filter-bar__btn--active' : ''}`}
          onClick={() => onChange(key)}
        >
          {label}
          <span className="filter-bar__count">{counts[key]}</span>
        </button>
      ))}
    </div>
  )
}
