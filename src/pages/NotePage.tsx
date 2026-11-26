import { useRef, useState, type FormEvent } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  createNote,
  deleteNote,
  getNoteById,
  getNotes,
  toggleNote,
  type Note,
} from "@/api/notesApi"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { useNavigate } from "react-router";

export function NotePage() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const queryClient = useQueryClient()

  const navigate = useNavigate()

  // 1. Список заміток
  const {
    data: notes = [],
    isPending,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["notes"],
    queryFn: getNotes,
  })

  // 2. Деталі однієї замітки (спрацьовує тільки при selectedId !== null)
  const {
    data: selectedNote,
    isPending: isDetailPending,
    isError: isDetailError,
  } = useQuery({
    queryKey: ["note", selectedId],
    queryFn: () => getNoteById(selectedId!),
    enabled: selectedId !== null,
  })

  // 3. Додавання нової замітки
  const addMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] })
      if (inputRef.current) inputRef.current.value = ""
    },
  })

  // 4. Зміна статусу з Optimistic Update
  const toggleMutation = useMutation({
    mutationFn: toggleNote,
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] })
      const previous = queryClient.getQueryData<Note[]>(["notes"])

      queryClient.setQueryData<Note[]>(["notes"], (old = []) =>
        old.map((note) => (note.id === id ? { ...note, completed } : note)),
      )

      return { previous }
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["notes"], context.previous)
      }
    },
    onSettled: (_data, _err, variables) => {
      queryClient.invalidateQueries({ queryKey: ["notes"] })
      queryClient.invalidateQueries({ queryKey: ["note", variables.id] })
    },
  })

  // 5. Видалення замітки
  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: (_data, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ["notes"] })
      if (selectedId === deletedId) {
        setSelectedId(null)
      }
    },
  })

  const handleAdd = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const content = inputRef.current?.value.trim()
    if (!content) return
    addMutation.mutate(content)
  }

  return (
    <main className="mx-auto max-w-lg p-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>
            Нотатки {isFetching && !isPending && "(Оновлення...)"}
          </CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => refetch()}
          >
            Оновити
          </Button>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <form onSubmit={handleAdd} className="flex gap-2">
            <Input
              ref={inputRef}
              aria-label="Нова замітка"
              placeholder="Нова замітка..."
            />
            <Button type="submit" disabled={addMutation.isPending}>
              {addMutation.isPending ? "Додавання..." : "Додати"}
            </Button>
          </form>

          {isPending && (
            <p className="text-sm text-muted-foreground">Завантаження...</p>
          )}
          {isError && (
            <p className="text-sm text-destructive">Помилка завантаження</p>
          )}
          {!isPending && !isError && notes.length === 0 && (
            <p className="text-sm text-muted-foreground">Список порожній</p>
          )}

          <ItemGroup className="gap-2">
            {notes.map((note) => (
              <Item key={note.id} variant="outline" size="sm">
                <ItemMedia>
                  <Checkbox
                    checked={note.completed}
                    aria-label={`Позначити "${note.content}"`}
                    onCheckedChange={() =>
                      toggleMutation.mutate({
                        id: note.id,
                        completed: !note.completed,
                      })
                    }
                  />
                </ItemMedia>

                <ItemContent>
                  <ItemTitle
                    className={
                      note.completed
                        ? "line-through text-muted-foreground"
                        : ""
                    }
                  >
                    {note.content}
                  </ItemTitle>
                </ItemContent>

                <ItemActions>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`/notes/${note.id}`)}
                  >
                    Деталі
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    disabled={
                      deleteMutation.isPending &&
                      deleteMutation.variables === note.id
                    }
                    onClick={() => deleteMutation.mutate(note.id)}
                  >
                    Видалити
                  </Button>
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>
        </CardContent>
      </Card>

      <Dialog
        open={selectedId !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Деталі замітки</DialogTitle>
          </DialogHeader>

          {isDetailPending && (
            <p className="text-sm text-muted-foreground">Завантаження...</p>
          )}
          {isDetailError && (
            <p className="text-sm text-destructive">
              Не вдалося завантажити деталі замітки
            </p>
          )}
          {selectedNote && (
            <div className="flex flex-col gap-1 text-sm">
              <p>
                <strong>ID:</strong> {selectedNote.id}
              </p>
              <p>
                <strong>Текст:</strong> {selectedNote.content}
              </p>
              <p>
                <strong>Статус:</strong>{" "}
                {selectedNote.completed ? "Виконано" : "Активна"}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}


