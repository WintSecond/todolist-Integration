import TodoItem from './TodoItem.jsx'

const emptyMessages = {
  all: 'Журнал пуст. Запишите первую задачу выше.',
  active: 'Активных задач нет — всё сделано.',
  completed: 'Пока ничего не отмечено выполненным.',
}

export default function TodoList({ todos, filter, onToggle, onDelete, onUpdate }) {
  if (todos.length === 0) {
    return <p className="todo-list__empty">{emptyMessages[filter]}</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}
