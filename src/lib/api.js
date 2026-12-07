const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

async function request(path, { method = "GET", body } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong")
  }

  return data
}

export const api = {
  submitContact: (data) => request("/api/contact", { method: "POST", body: data }),
}
