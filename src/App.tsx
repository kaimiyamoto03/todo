import { useTodos } from './hooks/useTodos';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

function App() {
  const {
    todos,
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos();

  const allCompleted = todos.length > 0 && todos.every(t => t.completed);

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <TodoInput
          onAdd={addTodo}
          onToggleAll={toggleAll}
          hasItems={todos.length > 0}
          allCompleted={allCompleted}
        />
      </header>

      {filteredTodos.length > 0 && (
        <section className="main">
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </section>
      )}

      {todos.length > 0 && (
        <Footer
          activeCount={activeCount}
          completedCount={completedCount}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
      )}

      {todos.length === 0 && (
        <p className="empty-hint">↑ タスクを入力して Enter を押してください</p>
      )}
    </section>
  );
}

export default App;
