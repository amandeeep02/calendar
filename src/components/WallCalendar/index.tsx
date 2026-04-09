import { useEffect, useReducer, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react'

import { useAccentColor } from '../../hooks/useAccentColor'
import { useCalendarDays } from '../../hooks/useCalendarDays'
import { useNotes } from '../../hooks/useNotes'
import { computeNextRange, useRangeSelection } from '../../hooks/useRangeSelection'
import type { CalendarAction, CalendarState, ThemeMode } from '../../types/calendar'
import {
  addDays,
  formatRange,
  getDaysBetween,
  getDatesInRange,
  getMonthLabel,
  getShortDateLabel,
  formatStorageDate,
} from '../../utils/dateUtils'
import { FALLBACK_ACCENT } from '../../utils/colorExtractor'
import CalendarGrid from './CalendarGrid'
import HeroImage from './HeroImage'
import MonthHeader from './MonthHeader'
import NotesPanel from './NotesPanel'
import RangeSummaryBadge from './RangeSummaryBadge'
import styles from './WallCalendar.module.css'

const DEFAULT_HEROES = [
  'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1528184039930-bd03972bd974?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=80',
]

const THEME_ORDER: ThemeMode[] = ['auto', 'ocean', 'forest', 'terracotta']
const THEME_COLORS: Record<Exclude<ThemeMode, 'auto'>, string> = {
  ocean: '#1E9BD7',
  forest: '#2F855A',
  terracotta: '#C96C4A',
}

function calendarReducer(state: CalendarState, action: CalendarAction): CalendarState {
  switch (action.type) {
    case 'PREV_MONTH': {
      const date = new Date(state.year, state.month - 1, 1)
      return { ...state, year: date.getFullYear(), month: date.getMonth(), direction: -1 }
    }
    case 'NEXT_MONTH': {
      const date = new Date(state.year, state.month + 1, 1)
      return { ...state, year: date.getFullYear(), month: date.getMonth(), direction: 1 }
    }
    case 'SELECT_DAY':
      return { ...state, range: computeNextRange(state.range, action.payload) }
    case 'CLEAR_RANGE':
      return { ...state, range: { startDate: null, endDate: null, hoverDate: null } }
    default:
      return state
  }
}

function getInitialState(): CalendarState {
  const today = new Date()
  return {
    year: today.getFullYear(),
    month: today.getMonth(),
    direction: 0,
    range: {
      startDate: null,
      endDate: null,
      hoverDate: null,
    },
  }
}

function WallCalendar() {
  const [state, dispatch] = useReducer(calendarReducer, undefined, getInitialState)
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    return (window.localStorage.getItem('wall-calendar-theme-mode') as ThemeMode | null) ?? 'auto'
  })
  const [heroImageUrl, setHeroImageUrl] = useState(DEFAULT_HEROES[state.month])
  const [heroImageInputUrl, setHeroImageInputUrl] = useState('')
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null)
  const [flipPhase, setFlipPhase] = useState<'idle' | 'flip-out' | 'flip-in'>('idle')
  const [navDisabled, setNavDisabled] = useState(false)
  const [focusedDate, setFocusedDate] = useState(() => new Date(state.year, state.month, new Date().getDate()))
  const objectUrlRef = useRef<string | null>(null)

  const days = useCalendarDays(state.year, state.month)
  const rangeSelection = useRangeSelection(days, state.range)
  const { notesRecord, setNoteForDate, characterLimit } = useNotes(state.year, state.month)
  const autoAccent = useAccentColor(imageElement)

  useEffect(() => {
    window.localStorage.setItem('wall-calendar-theme-mode', themeMode)
  }, [themeMode])

  useEffect(() => {
    if (!heroImageInputUrl && !objectUrlRef.current) {
      setHeroImageUrl(DEFAULT_HEROES[state.month])
    }
  }, [state.month, heroImageInputUrl])

  useEffect(() => {
    const accent = themeMode === 'auto' ? autoAccent : THEME_COLORS[themeMode]
    document.documentElement.style.setProperty('--accent', accent ?? FALLBACK_ACCENT)
  }, [autoAccent, themeMode])

  useEffect(() => {
    setFocusedDate((current) => {
      if (current.getFullYear() === state.year && current.getMonth() === state.month) {
        return current
      }

      return new Date(state.year, state.month, 1)
    })
  }, [state.month, state.year])

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
      }
    }
  }, [])

  const monthLabel = getMonthLabel(state.year, state.month)
  const { startDate, endDate } = state.range
  const rangeSummary = startDate && endDate
    ? `${formatRange(startDate, endDate)} · ${getDaysBetween(startDate, endDate)} days`
    : null
  
  const rangeStart = startDate || focusedDate
  const rangeEnd = endDate || focusedDate
  const focusedNotes = notesRecord[formatStorageDate(rangeStart)] || ''
  const notePreview = focusedNotes.trim() ? `Events: ${focusedNotes.trim().split('\n').length}` : null

  const runMonthTransition = (action: Extract<CalendarAction, { type: 'PREV_MONTH' | 'NEXT_MONTH' }>) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      dispatch(action)
      return
    }

    setNavDisabled(true)
    setFlipPhase('flip-out')

    window.setTimeout(() => {
      dispatch(action)
      setFlipPhase('flip-in')

      window.setTimeout(() => {
        setFlipPhase('idle')
        setNavDisabled(false)
      }, 150)
    }, 150)
  }

  const cycleTheme = () => {
    const currentIndex = THEME_ORDER.indexOf(themeMode)
    setThemeMode(THEME_ORDER[(currentIndex + 1) % THEME_ORDER.length])
  }

  const handleSelectDay = (date: Date) => {
    dispatch({ type: 'SELECT_DAY', payload: date })
    setFocusedDate(date)
  }

  const navigateFromKeyboard = (nextDate: Date) => {
    const currentMonthIndex = state.year * 12 + state.month
    const targetMonthIndex = nextDate.getFullYear() * 12 + nextDate.getMonth()

    if (targetMonthIndex < currentMonthIndex) {
      runMonthTransition({ type: 'PREV_MONTH' })
    } else if (targetMonthIndex > currentMonthIndex) {
      runMonthTransition({ type: 'NEXT_MONTH' })
    }

    setFocusedDate(nextDate)
  }

  const handleGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        navigateFromKeyboard(addDays(focusedDate, -1))
        break
      case 'ArrowRight':
        event.preventDefault()
        navigateFromKeyboard(addDays(focusedDate, 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        navigateFromKeyboard(addDays(focusedDate, -7))
        break
      case 'ArrowDown':
        event.preventDefault()
        navigateFromKeyboard(addDays(focusedDate, 7))
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        handleSelectDay(focusedDate)
        break
      case 'Escape':
        event.preventDefault()
        dispatch({ type: 'CLEAR_RANGE' })
        break
      default:
        break
    }
  }

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
    }

    const nextObjectUrl = URL.createObjectURL(file)
    objectUrlRef.current = nextObjectUrl
    setHeroImageInputUrl('')
    setHeroImageUrl(nextObjectUrl)
    event.target.value = ''
  }

  const applyImageUrl = () => {
    const nextUrl = heroImageInputUrl.trim()
    if (!nextUrl) {
      return
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }

    setHeroImageUrl(nextUrl)
  }

  return (
    <main className={styles.shell}>
      <div 
        className={styles.card}
      >
        <HeroImage
          imageUrl={heroImageUrl}
          imageInputUrl={heroImageInputUrl}
          monthLabel={monthLabel}
          onFileSelect={handleFileSelect}
          onImageUrlChange={setHeroImageInputUrl}
          onImageUrlApply={applyImageUrl}
          onImageLoad={setImageElement}
        />

        <section className={styles.bodyPanel}>
          <MonthHeader
            monthLabel={monthLabel}
            onPrevious={() => runMonthTransition({ type: 'PREV_MONTH' })}
            onNext={() => runMonthTransition({ type: 'NEXT_MONTH' })}
            themeMode={themeMode}
            onCycleTheme={cycleTheme}
            navDisabled={navDisabled}
          />

          <CalendarGrid
            days={days}
            focusedDate={focusedDate}
            getStatus={rangeSelection.getStatus}
            onSelectDay={handleSelectDay}
            onFocusDay={setFocusedDate}
            onKeyDown={handleGridKeyDown}
            flipPhase={flipPhase}
            notesRecord={notesRecord}
          />

          {rangeSummary ? (
            <RangeSummaryBadge
              summary={rangeSummary}
              notePreview={notePreview}
              onClear={() => dispatch({ type: 'CLEAR_RANGE' })}
            />
          ) : null}

          <NotesPanel
            notes={focusedNotes}
            characterLimit={characterLimit}
            dateLabel={startDate && endDate ? formatRange(startDate, endDate) : getShortDateLabel(focusedDate)}
            onChange={(value) => {
               const targetDates = getDatesInRange(rangeStart, rangeEnd).map(formatStorageDate)
               setNoteForDate(targetDates, value)
            }}
          />
        </section>
      </div>
    </main>
  )
}

export default WallCalendar
