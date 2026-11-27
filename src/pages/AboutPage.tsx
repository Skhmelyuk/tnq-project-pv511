import { useUser } from "@/main"


export function AboutPage() {

  const user = useUser()

  return (
    <section className="flex flex-col gap-3">
      <h1 className="text-2xl font-bold">Про проєкт</h1>

      <p className="text-6xl text-red-700 mx-5 mx-5">{user?.name} - {user?.group}</p>
      <button className="px-6 py-2 bg-amber-500 rounded-3xl" onClick={() => user?.setName("Serhii")}>Змінити ім'я</button>

      <p className="text-sm text-muted-foreground">
        Цей застосунок демонструє поєднання клієнтської маршрутизації React Router v8
        (Data Mode) та серверного кешу TanStack Query v5.
      </p>
      <ul className="list-inside list-disc text-sm text-muted-foreground">
        <li><code>createBrowserRouter</code> + <code>RouterProvider</code></li>
        <li>Вкладені маршрути та <code>&lt;Outlet /&gt;</code></li>
        <li>Динамічні параметри <code>useParams</code></li>
        <li>Фільтрація через <code>useSearchParams</code></li>
        <li>Завантаження даних через <code>loader</code> + <code>useLoaderData</code></li>
      </ul>
    </section>
  )
}