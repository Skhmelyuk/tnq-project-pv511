import { Link } from "react-router"
import { Button } from "@/components/ui/button"

export function HomePage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Керування нотатками (Data Mode)</h1>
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