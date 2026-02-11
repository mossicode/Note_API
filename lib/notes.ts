const API_URL = process.env.NEXT_PUBLIC_API_URL + "/api/notes"

export interface Note {
  _id: string
  title: string
  description: string
  archived?: boolean
  createdAt?: string
  updatedAt?: string
}

export const getNotes = async (): Promise<Note[]> => {
  const res = await fetch(API_URL, { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to fetch notes")
  return res.json()
}

export const createNote = async (note: {
  title: string
  description: string
  archived?:boolean
}) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  })

  if (!res.ok) throw new Error("Failed to create note")
  return res.json()
}
export const updateNote = async (
  id: string,
  note: {
    title: string
    description: string
    archived?: boolean
  }
  ) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  })

  if (!res.ok) throw new Error("Failed to update note")
  return res.json()
}
export const deleteNote = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) throw new Error("Failed to delete note")
  return res.json()
}
export const getNoteById = async (id: string) => {
  const res = await fetch(`http://localhost:3000/api/notes/${id}`)

  if (!res.ok) {
    throw new Error("Failed to fetch note")
  }

  return res.json()
}