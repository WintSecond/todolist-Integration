import { useState } from 'react'

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description)

  function handleSave() {
    const trimmed = title.trim()
    if (!trimmed) return
    onUpdate(todo.id, { title: trimmed, description: description.trim() })
    setIsEditing(false)
  }

  function handleCancel() {
    setTitle(todo.title)
    setDescription(todo.description)
    setIsEditing(false)
  }

  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--done' : ''}`}>
      <button
        type="button"
        className="todo-item__check"
        onClick={() => onToggle(todo.id)}
        aria-pressed={todo.completed}
        aria-label={todo.completed ? 'Снять отметку о выполнении' : 'Отметить как выполненное'}
      >
        {todo.completed && (
          <svg viewBox="0 0 24 24" className="todo-item__check-mark" aria-hidden="true">
            <path
              d="M4 13 L9.5 18.5 L20 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              className="todo-item__check-path"
            />
          </svg>
        )}
      </button>

      <div className="todo-item__body">
        {isEditing ? (
          <div className="todo-item__edit">
            <input
              type="text"
              className="todo-form__input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
            <input
              type="text"
              className="todo-form__input todo-form__input--secondary"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Заметка"
            />
            <div className="todo-item__edit-actions">
              <button type="button" className="todo-item__link" onClick={handleSave}>
                Сохранить
              </button>
              <button type="button" className="todo-item__link todo-item__link--muted" onClick={handleCancel}>
                Отмена
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="todo-item__title">{todo.title}</p>
            {todo.description && <p className="todo-item__description">{todo.description}</p>}
            <div className="todo-item__meta">
              <span>{dateFormatter.format(new Date(todo.createdAt))}</span>
              <button type="button" className="todo-item__link" onClick={() => setIsEditing(true)}>
                Изменить
              </button>
              <button
                type="button"
                className="todo-item__link todo-item__link--danger"
                onClick={() => onDelete(todo.id)}
              >
                Удалить
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  )
}
