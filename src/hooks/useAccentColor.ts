import { useEffect, useState } from 'react'

import { extractAccentColor, FALLBACK_ACCENT } from '../utils/colorExtractor'

export function useAccentColor(imageElement: HTMLImageElement | null) {
  const [accentColor, setAccentColor] = useState(FALLBACK_ACCENT)

  useEffect(() => {
    let cancelled = false

    async function updateAccent() {
      if (!imageElement) {
        setAccentColor(FALLBACK_ACCENT)
        return
      }

      const nextAccent = await extractAccentColor(imageElement)
      if (!cancelled) {
        setAccentColor(nextAccent)
      }
    }

    void updateAccent()

    return () => {
      cancelled = true
    }
  }, [imageElement])

  useEffect(() => {
    document.documentElement.style.setProperty('--auto-accent', accentColor)
  }, [accentColor])

  return accentColor
}
