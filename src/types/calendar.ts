export type RangeStatus =
  | 'start'
  | 'end'
  | 'in-range'
  | 'today'
  | 'other-month'
  | null

export interface Day {
  date: Date
  dayOfMonth: number
  isCurrentMonth: boolean
  isToday: boolean
  holiday: string | null
}

export interface RangeState {
  startDate: Date | null
  endDate: Date | null
  hoverDate: Date | null
}

export interface CalendarState {
  year: number
  month: number
  range: RangeState
  direction: number
}

export type CalendarAction =
  | { type: 'PREV_MONTH' }
  | { type: 'NEXT_MONTH' }
  | { type: 'SELECT_DAY'; payload: Date }
  | { type: 'CLEAR_RANGE' }

export type ThemeMode = 'auto' | 'ocean' | 'forest' | 'terracotta'
