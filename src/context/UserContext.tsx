import { createContext, useState, type ReactNode, useContext } from "react"

interface UserContexValue {
  name: string;
  group: string;
  setName: (name: string) => void
}


export const UserContext = createContext<UserContexValue | null>(null)


export function UserProvider({ children }: {children : ReactNode}) {

  const [name, setName] = useState("Oleksandr")

  return (
    <UserContext value={{group: "PV511", name, setName}}>
      { children }
    </UserContext>
  )
}

export function useUser() {
  const context = useContext(UserContext)

  if (!context) {
    throw new Error("Контекст не вдалось отримати")
  }

  return context
}