import { createContext, useContext, useState, ReactNode } from 'react'

type User = { name: string; avatar: string }

type AppState = {
  user: User
}

const AppCtx = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User>({ name: 'CatExplorer', avatar: '🐱' })
  return <AppCtx.Provider value={{ user }}>{children}</AppCtx.Provider>
}

export function useApp() {
  const ctx = useContext(AppCtx)
  if (!ctx) throw new Error('AppContext missing')
  return ctx
}
