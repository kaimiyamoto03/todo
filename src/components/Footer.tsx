import { FilterType } from '../types';

interface Props {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'すべて', value: 'all' },
  { label: '未完了', value: 'active' },
  { label: '完了済み', value: 'completed' },
];

export default function Footer({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: Props) {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> 件残り
      </span>
      <ul className="filters">
        {FILTERS.map(f => (
          <li key={f.value}>
            <button
              className={filter === f.value ? 'selected' : ''}
              onClick={() => onFilterChange(f.value)}
            >
              {f.label}
            </button>
          </li>
        ))}
      </ul>
      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          完了済みを削除
        </button>
      )}
    </footer>
  );
}
