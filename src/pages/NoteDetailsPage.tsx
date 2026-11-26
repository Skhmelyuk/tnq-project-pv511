import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Link, useNavigate, useParams } from "react-router"
import { deleteNote, getNoteById, toggleNote } from "@/api/notesApi"
import { Button } from "@/components/ui/button"

export function NoteDetailsPage() {
  // 1. Дістаємо динамічний параметр з URL (/notes/:noteId)
  const { noteId } = useParams<{ noteId: string }>()

  const navigate = useNavigate()
  const queryClient = useQueryClient()

  // 2. Завантажуємо деталі нотатки (enabled гарантує, що запит піде лише при наявності noteId)
  const {
    data: note,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["note", noteId],
    queryFn: () => getNoteById(noteId!),
    enabled: Boolean(noteId),
  })

  const toggleMutation = useMutation({
    mutationFn: toggleNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] })
      queryClient.invalidateQueries({ queryKey: ["note", noteId] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] })
      // 3. Після видалення повертаємо користувача до списку нотаток
      navigate("/notes", { replace: true })
    },
  })

  if (isPending) {
    return <p className="text-sm text-muted-foreground">Завантаження деталей нотатки...</p>
  }

  if (isError || !note) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-destructive">Нотатку #{noteId} не знайдено.</p>
        <div>
          <Button type="button" variant="outline" onClick={() => navigate("/notes")}>
            Повернутися до списку
          </Button>
        </div>
      </div>
    )
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Деталі нотатки</h1>
        <Link to="/notes" className="text-sm text-primary underline underline-offset-4">
          ← До списку
        </Link>
      </div>

      <div className="rounded-lg border bg-muted/30 p-4 text-sm">
        <p>
          <strong>ID:</strong> <code>{note.id}</code>
        </p>
        <p className="mt-2">
          <strong>Текст:</strong> {note.content}
        </p>
        <p className="mt-2">
          <strong>Статус:</strong> {note.completed ? "✅ Виконано" : "⏳ Активна"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={toggleMutation.isPending}
          onClick={() =>
            toggleMutation.mutate({ id: note.id, completed: !note.completed })
          }
        >
          {note.completed ? "Позначити активною" : "Позначити виконаною"}
        </Button>

        <Button
          type="button"
          variant="destructive"
          disabled={deleteMutation.isPending}
          onClick={() => deleteMutation.mutate(note.id)}
        >
          {deleteMutation.isPending ? "Видалення..." : "Видалити нотатку"}
        </Button>
      </div>
    </section>
  )
}