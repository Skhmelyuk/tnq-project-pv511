import axios from "axios"

export interface Note {
  id: string
  content: string
  completed: boolean
}

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export const getNotes = async (): Promise<Note[]> => {
  const { data } = await api.get<Note[]>("/notes")
  return data
}

export const getNoteById = async (id: string): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${id}`)
  return data
}

export const createNote = async (content: string): Promise<Note> => {
  const { data } = await api.post<Note>("/notes", {
    content,
    completed: false,
  })
  return data
}

export const toggleNote = async ({
  id,
  completed,
}: {
  id: string
  completed: boolean
}): Promise<Note> => {
  const { data } = await api.patch<Note>(`/notes/${id}`, { completed })
  return data
}

export const deleteNote = async (id: string): Promise<void> => {
  await api.delete(`/notes/${id}`)
}
