import { createContext, useContext, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const PreferencesContext = createContext(null)

export function PreferencesProvider({ children }) {
  const [largeType, setLargeType] = useLocalStorage('noah-ark-large-type', false)

  useEffect(() => {
    document.documentElement.lang = 'zh-Hant'
    document.documentElement.dataset.type = largeType ? 'large' : 'standard'
  }, [largeType])

  const toggleLargeType = () => setLargeType((prev) => !prev)

  return (
    <PreferencesContext.Provider value={{ largeType, toggleLargeType, setLargeType }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider')
  return ctx
}
