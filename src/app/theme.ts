import { useEffect } from 'react'
import { useSettings } from '../data/hooks'

const THEME_COLORS = { dark: '#11151b', light: '#eef0ee' } as const

export function useTheme() {
  const theme = useSettings()?.theme === 'light' ? 'light' : 'dark'
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
  }, [theme])
}
