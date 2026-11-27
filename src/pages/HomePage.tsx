import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { useUser } from "@/main"

export function HomePage() {

  const user = useUser()

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Керування нотатками (Data Mode)</h1>
      <p className="text-6xl text-red-700 mx-5 mx-5">{user?.name} - {user?.group}</p>
      <p className="text-sm text-muted-foreground">
        Ласкаво просимо! Перейдіть до списку нотаток, щоб створювати, фільтрувати,
        переглядати деталі на окремих сторінках та видаляти записи.
      </p>
      <div>
        <Button render={<Link to="/notes" />}>Перейти до нотаток</Button>
      </div>
    </section>
  )
}