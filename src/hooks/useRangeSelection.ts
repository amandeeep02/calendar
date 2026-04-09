import { useMemo } from 'react'

import type { Day, RangeState, RangeStatus } from '../types/calendar'
import { isSameDay, startOfDay } from '../utils/dateUtils'

export function computeNextRange(range: RangeState, selectedDate: Date): RangeState {
  const normalizedDate = startOfDay(selectedDate)

  if (!range.startDate) {
    return { startDate: normalizedDate, endDate: null, hoverDate: null }
  }

  if (range.startDate && !range.endDate) {
    const start = startOfDay(range.startDate)

    if (normalizedDate.getTime() < start.getTime()) {
      return { startDate: normalizedDate, endDate: start, hoverDate: null }
    }

    return { startDate: start, endDate: normalizedDate, hoverDate: null }
  }

  return { startDate: normalizedDate, endDate: null, hoverDate: null }
}

export function getRangeStatus(day: Day, range: RangeState): RangeStatus {
  const { startDate, endDate } = range
  const date = startOfDay(day.date)

  if (!day.isCurrentMonth) {
    return 'other-month'
  }

  if (startDate && isSameDay(date, startDate) && endDate && isSameDay(date, endDate)) {
    return 'start'
  }

  if (startDate && isSameDay(date, startDate)) {
    return 'start'
  }

  if (endDate && isSameDay(date, endDate)) {
    return 'end'
  }

  if (
    startDate &&
    endDate &&
    date.getTime() > startOfDay(startDate).getTime() &&
    date.getTime() < startOfDay(endDate).getTime()
  ) {
    return 'in-range'
  }

  if (day.isToday) {
    return 'today'
  }

  return null
}

export function useRangeSelection(days: Day[], range: RangeState) {
  return useMemo(
    () => ({
      getStatus: (day: Day) => getRangeStatus(day, range),
      startDate: range.startDate,
      endDate: range.endDate,
      selectedDays: range.startDate && range.endDate
        ? days.filter((day) => {
            const status = getRangeStatus(day, range)
            return status === 'start' || status === 'end' || status === 'in-range'
          })
        : [],
    }),
    [days, range],
  )
}
