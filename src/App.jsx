import { useEffect, useMemo, useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'
import FilterBar from './components/FilterBar.jsx'
import * as api from './api/todos.js'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [error, setError] = useState('')

  useEffect(() => {
    loadTodos()
  }, [])

  async function loadTodos() {
    setStatus('loading')
    setError('')
    try {
      const data = await api.fetchTodos()
      setTodos(data)
      setStatus('ready')
    } catch (err) {
      setError(err.message || 'Не удалось связаться с сервером.')
      setStatus('error')
    }
  }

  // Create
  async function addTodo({ title, description }) {
    try {
      const newTodo = await api.createTodo({ title, description })
      setTodos((prev) => [newTodo, ...prev])
    } catch (err) {
      setError(err.message || 'Не удалось создать задачу.')
    }
  }

  // Update (toggle completed)
  async function toggleTodo(id) {
    const target = todos.find((t) => t.id === id)
    if (!target) return
    try {
      const updated = await api.updateTodo(id, { completed: !target.completed })
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch (err) {
      setError(err.message || 'Не удалось обновить задачу.')
    }
  }

  // Update (edit fields)
  async function updateTodoFields(id, changes) {
    try {
      const updated = await api.updateTodo(id, changes)
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch (err) {
      setError(err.message || 'Не удалось сохранить изменения.')
    }
  }

  // Delete
  async function removeTodo(id) {
    try {
      await api.deleteTodo(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError(err.message || 'Не удалось удалить задачу.')
    }
  }

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos]
  )

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  return (
    <div className="page">
      <header className="page__header">
        <p className="page__eyebrow">Лабораторная работа №3 — Integration</p>
        <h1 className="page__title">Журнал задач</h1>
        <p className="page__subtitle">
          React SPA подключён к Symfony API — все действия сохраняются на сервере.
        </p>
      </header>

      <main className="page__main">
        {status === 'error' && (
          <div className="api-banner">
            <span>{error || 'Сервер недоступен.'}</span>
            <button type="button" className="api-banner__retry" onClick={loadTodos}>
              Повторить
            </button>
          </div>
        )}

        {status === 'loading' ? (
          <p className="todo-list__empty">Загружаем журнал…</p>
        ) : (
          <>
            <TodoForm onAdd={addTodo} />
            <FilterBar current={filter} onChange={setFilter} counts={counts} />
            <TodoList
              todos={visibleTodos}
              filter={filter}
              onToggle={toggleTodo}
              onDelete={removeTodo}
              onUpdate={updateTodoFields}
            />
          </>
        )}
      </main>
    </div>
  )
}
