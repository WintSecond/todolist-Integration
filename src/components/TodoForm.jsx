import { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()

    if (!trimmed) {
      setError('Без названия задача не запишется в журнал.')
      return
    }

    onAdd({ title: trimmed, description: description.trim() })
    setTitle('')
    setDescription('')
    setError('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form__row">
        <input
          type="text"
          className="todo-form__input"
          placeholder="Новая запись в журнале…"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            if (error) setError('')
          }}
          aria-label="Название задачи"
        />
        <button type="submit" className="todo-form__submit">
          Записать
        </button>
      </div>
      <input
        type="text"
        className="todo-form__input todo-form__input--secondary"
        placeholder="Заметка (необязательно)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        aria-label="Описание задачи"
      />
      {error && <p className="todo-form__error">{error}</p>}
    </form>
  )
}
