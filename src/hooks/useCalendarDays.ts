import { useMemo } from 'react'

import type { Day } from '../types/calendar'
import { HOLIDAYS } from '../utils/holidays'
import { isToday } from '../utils/dateUtils'

function formatHolidayKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function useCalendarDays(year: number, month: number) {
  return useMemo<Day[]>(() => {
    const firstOfMonth = new Date(year, month, 1)
    const mondayOffset = (firstOfMonth.getDay() + 6) % 7
    const gridStart = new Date(year, month, 1 - mondayOffset)

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart)
      date.setDate(gridStart.getDate() + index)

      return {
        date,
        dayOfMonth: date.getDate(),
        isCurrentMonth: date.getMonth() === month,
        isToday: isToday(date),
        holiday: HOLIDAYS[formatHolidayKey(date)] ?? null,
      }
    })
  }, [month, year])
}
