import { useCallback, useEffect, useRef, useState } from 'react'

import { clampText, formatStorageMonth } from '../utils/dateUtils'

const NOTES_PREFIX = 'wall-calendar-notes-v2'
const CHARACTER_LIMIT = 500

function getStorageKey(year: number, month: number) {
  return `${NOTES_PREFIX}-${formatStorageMonth(year, month)}`
}

export function useNotes(year: number, month: number) {
  const [notesRecord, setNotesRecord] = useState<Record<string, string>>({})
  const timerRef = useRef<number | null>(null)
  const hydratedRef = useRef(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(getStorageKey(year, month))
      if (raw) {
        const parsed = JSON.parse(raw)
        hydratedRef.current = true
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setNotesRecord(parsed)
      } else {
        hydratedRef.current = true
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setNotesRecord({})
      }
    } catch {
      hydratedRef.current = true
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotesRecord({})
    }
  }, [month, year])

  useEffect(() => {
    if (!hydratedRef.current) return

    if (timerRef.current) window.clearTimeout(timerRef.current)

    timerRef.current = window.setTimeout(() => {
      window.localStorage.setItem(getStorageKey(year, month), JSON.stringify(notesRecord))
    }, 300)

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [month, notesRecord, year])

  const setNoteForDate = useCallback((dateStrs: string[], value: string) => {
    setNotesRecord((prev) => {
      const copy = { ...prev }
      const clamped = clampText(value, CHARACTER_LIMIT)
      
      dateStrs.forEach(dateStr => {
        if (!clamped.trim()) {
          delete copy[dateStr]
        } else {
          copy[dateStr] = clamped
        }
      })
      
      return copy
    })
  }, [])

  return {
    notesRecord,
    setNoteForDate,
    characterLimit: CHARACTER_LIMIT,
  }
}
