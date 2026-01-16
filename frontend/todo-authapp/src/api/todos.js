const API_URL = "http://localhost:5050/api/todos";

function getAuthHeaders(token) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getTodos(token) {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: getAuthHeaders(token),
  });
  const data = await response.json();
  return data;
}

export async function createTodo(text, token) {
  const response = await fetch(`${API_URL}`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify({ text }),
  });
  const data = await response.json();
  return data;
}

export async function updateTodo(id, updates, token) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(token),
    body: JSON.stringify(updates),
  });

  const data = await response.json();
  return data;
}

export async function deleteTodo(id, token) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(token),
  });

  const data = await response.json();
  return data;
}
