'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { AnimatePresence } from 'framer-motion'

interface AppContextType {
  reduceMotion: boolean
  toggleReduceMotion: () => void
}

const AppContext = createContext<AppContextType>({
  reduceMotion: false,
  toggleReduceMotion: () => {},
})

export const useAppContext = () => useContext(AppContext)

export function Providers({ children }: { children: ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    // Detectar preferência do sistema
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mediaQuery.matches)

    // Listener para mudanças
    const handleChange = (e: MediaQueryListEvent) => {
      setReduceMotion(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const toggleReduceMotion = () => {
    setReduceMotion(prev => !prev)
  }

  return (
    <AppContext.Provider value={{ reduceMotion, toggleReduceMotion }}>
      <AnimatePresence mode="wait">
        {children}
      </AnimatePresence>
    </AppContext.Provider>
  )
}
