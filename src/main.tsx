import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider } from "react-router/dom";
import { router } from "./router.tsx"
import { UserProvider } from "./context/UserContext.tsx";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Як довго дані вважаються "свіжими" і не запитуються повторно
      staleTime: 10_000, // 10 секунд
      // Як довго кеш зберігається у пам'яті після того, як компонент відмонтовано
      gcTime: 1000 * 60 * 10,   // 10 хвилин
      // Кількість повторних спроб при помилці
      retry: 1,
    },
  },
});



createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient} >
        <UserProvider>
          <RouterProvider router={router} />
          <ReactQueryDevtools initialIsOpen={false} />
        </UserProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
)
