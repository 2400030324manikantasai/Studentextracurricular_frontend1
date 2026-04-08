const BASE_URL = "http://localhost:8080/api"

export async function getUsers() {
  const res = await fetch(`${BASE_URL}/users`)
  if (!res.ok) throw new Error("Failed to fetch users")
  return res.json()
}

export async function getActivities() {
  const res = await fetch(`${BASE_URL}/activities`)
  if (!res.ok) throw new Error("Failed to fetch activities")
  return res.json()
}

export async function signupUser(name, email, password) {
  const res = await fetch(`${BASE_URL}/users/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || "Signup failed")
  return data
}

export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || "Login failed")
  return data
}

export async function registerForActivity(userId, activityId) {
  const res = await fetch(`${BASE_URL}/users/${userId}/register/${activityId}`, {
    method: "POST"
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || "Registration failed")
  return data
}

export async function createActivity(payload) {
  const res = await fetch(`${BASE_URL}/activities`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: payload.name, type: payload.type, date: payload.date })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || "Failed to create activity")
  return data
}
