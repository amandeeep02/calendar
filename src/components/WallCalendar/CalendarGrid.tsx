import type { KeyboardEvent } from 'react'

import type { Day, RangeStatus } from '../../types/calendar'

import { formatStorageDate } from '../../utils/dateUtils'
import DayCell from './DayCell'
import WeekdayLabels from './WeekdayLabels'
import styles from './WallCalendar.module.css'

export interface StreakedEvent {
  text: string;
  isStart: boolean;
  isEnd: boolean;
}

interface CalendarGridProps {
  days: Day[]
  focusedDate: Date
  getStatus: (day: Day) => RangeStatus
  onSelectDay: (date: Date) => void
  onFocusDay: (date: Date) => void
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void
  flipPhase: 'idle' | 'flip-out' | 'flip-in'
  notesRecord: Record<string, string>
}

function CalendarGrid({
  days,
  focusedDate,
  getStatus,
  onSelectDay,
  onFocusDay,
  onKeyDown,
  flipPhase,
  notesRecord,
}: CalendarGridProps) {
  const dayEvents = days.map((day) => {
    const raw = notesRecord[formatStorageDate(day.date)] || ''
    return raw.split('\n').filter(Boolean)
  })

  return (
    <section className={styles.calendarPanel}>
      <WeekdayLabels />
      <div
        role="grid"
        aria-label="Monthly calendar"
        className={`${styles.calendarGrid} ${styles[flipPhase]}`}
        onKeyDown={onKeyDown}
      >
        {days.map((day, index) => {
          const eventsList = dayEvents[index]
          const streakedEvents: StreakedEvent[] = eventsList.map((text, i) => {
             const prevDayHasIt = index > 0 && dayEvents[index - 1][i] === text && (index % 7 !== 0)
             const nextDayHasIt = index < days.length - 1 && dayEvents[index + 1][i] === text && ((index + 1) % 7 !== 0)
             return {
               text,
               isStart: !prevDayHasIt,
               isEnd: !nextDayHasIt,
             }
          })

          return (
            <DayCell
              key={day.date.toISOString()}
              day={day}
              status={getStatus(day)}
              isWeekend={index % 7 >= 5}
              isFocused={
                focusedDate.getFullYear() === day.date.getFullYear() &&
                focusedDate.getMonth() === day.date.getMonth() &&
                focusedDate.getDate() === day.date.getDate()
              }
              animationDelay={`${(index % 7) * 50}ms`}
              events={streakedEvents}
              onSelect={onSelectDay}
              onFocus={onFocusDay}
            />
          )
        })}
      </div>
    </section>
  )
}

export default CalendarGrid

