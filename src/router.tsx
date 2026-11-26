
import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { AboutPage } from "./pages/AboutPage.tsx";
import { NotePage } from "./pages/NotePage.tsx";
import { NoteDetailsPage } from "./pages/NoteDetailsPage.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage
      },
      {
        path: "notes",
        Component: NotePage
      },
      {
        path: "notes/:noteId",
        Component: NoteDetailsPage
      },
      {
        path: "about",
        Component: AboutPage
      }
    ]
  },
])

//    / --> RootLayout --> App
//    /about --> RootLayout --> element