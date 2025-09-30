import { createContext } from "react"

export const GlobProvider = createContext()

export default function GlobContext({children}) {
  const x = "This is a global context"
  return (
    <GlobProvider.Provider value={{x}}>
      {children}
    </GlobProvider.Provider>
  )
}
