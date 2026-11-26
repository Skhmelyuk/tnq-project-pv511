import { NavLink, Outlet } from "react-router"
import { Card } from "@/components/ui/card"

export function RootLayout() {


  const linkClass = ({ isActive, isPending }: { isActive: boolean; isPending: boolean }) =>
    [
      "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
      isPending && "opacity-60",
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground",
    ]
      .filter(Boolean)
      .join(" ")

  return (
    <div className="min-h-svh bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-[1344px] items-center justify-between px-6 py-3">
          <span className="font-semibold tracking-tight">&#x1f4dd; Notes App</span>

          <nav aria-label="Головна навігація" className="flex items-center gap-2">
            {/* Важливо: проп `end` не дає "/" підсвічуватися, коли ми на "/notes" */}
            <NavLink to="/" end className={linkClass}>
              Головна
            </NavLink>
            <NavLink to="/notes" className={linkClass}>
              Нотатки
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              Про проєкт
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1344px] p-6">
        <Card className="p-6">
          {/* Сюди рендеряться HomePage, NotesPage, NoteDetailsPage або AboutPage */}
          <Outlet />
        </Card>
      </main>
    </div>
  )
}