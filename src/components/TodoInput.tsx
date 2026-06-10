import { useState, useRef } from 'react';

interface Props {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasItems: boolean;
  allCompleted: boolean;
}

export default function TodoInput({ onAdd, onToggleAll, hasItems, allCompleted }: Props) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      onAdd(value);
      setValue('');
    }
  };

  return (
    <div className="todo-input-row">
      {hasItems && (
        <button
          className={`toggle-all-btn ${allCompleted ? 'all-done' : ''}`}
          onClick={onToggleAll}
          title="すべて切り替え"
          aria-label="すべて完了/未完了を切り替え"
        >
          ❯
        </button>
      )}
      <input
        ref={inputRef}
        type="text"
        className="new-todo"
        placeholder="今日のタスクは？"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
    </div>
  );
}
