const API_URL = 'http://127.0.0.1:8000/api/todos'

async function handleResponse(response) {
  if (!response.ok) {
    let message = `Ошибка сервера (${response.status})`
    try {
      const body = await response.json()
      if (body?.error) message = body.error
    } catch {
      // тело могло быть пустым (например, при 204) — оставляем сообщение по умолчанию
    }
    throw new Error(message)
  }

  if (response.status === 204) return null
  return response.json()
}

export async function fetchTodos() {
  const response = await fetch(API_URL)
  return handleResponse(response)
}

export async function createTodo({ title, description }) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  })
  return handleResponse(response)
}

export async function updateTodo(id, changes) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  })
  return handleResponse(response)
}

export async function deleteTodo(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
  return handleResponse(response)
}
