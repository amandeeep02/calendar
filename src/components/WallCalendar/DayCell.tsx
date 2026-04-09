import { memo } from 'react'

import type { Day, RangeStatus } from '../../types/calendar'
import type { StreakedEvent } from './CalendarGrid'

import styles from './WallCalendar.module.css'

interface DayCellProps {
  day: Day
  status: RangeStatus
  isWeekend: boolean
  isFocused: boolean
  animationDelay: string
  events: StreakedEvent[]
  onSelect: (date: Date) => void
  onFocus: (date: Date) => void
}

function DayCellComponent({
  day,
  status,
  isWeekend,
  isFocused,
  animationDelay,
  events,
  onSelect,
  onFocus,
}: DayCellProps) {
  const isSelected = status === 'start' || status === 'end' || status === 'in-range'
  const classNames = [
    styles.dayCell,
    status ? styles[`status${status.replace(/(^|-)(\w)/g, (_, _separator, character) => character.toUpperCase())}`] : '',
    isWeekend && !isSelected ? styles.weekend : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      role="gridcell"
      aria-selected={isSelected}
      className={classNames}
      data-focused={isFocused}
      style={{ ['--range-delay' as string]: animationDelay }}
      onClick={() => onSelect(day.date)}
      onFocus={() => onFocus(day.date)}
      title={day.holiday ?? undefined}
      aria-label={`${day.date.toDateString()}${day.holiday ? `, ${day.holiday}` : ''}`}
    >
      <span className={styles.dayCellInner}>
        <span className={styles.dayCellTop}>
          <span className={styles.dayNumber}>{day.dayOfMonth}</span>
          <span className={styles.dayIndicators}>
            {day.holiday ? <span className={styles.holidayDot} aria-hidden="true" title={day.holiday} /> : null}
          </span>
        </span>
        {events.length > 0 && (
          <span className={styles.eventContainer}>
            {events.slice(0, 3).map((event, i) => {
              const pillClasses = [
                styles.eventPill,
                event.isStart ? styles.streakStart : '',
                event.isEnd ? styles.streakEnd : '',
                !event.isStart && !event.isEnd ? styles.streakMiddle : ''
              ].filter(Boolean).join(' ')
              
              return (
               <span key={i} className={pillClasses} style={{ color: event.isStart ? undefined : 'transparent' }}>
                 {event.text}
               </span>
              )
            })}
            {events.length > 3 && (
              <span className={styles.eventMore}>+{events.length - 3} more</span>
            )}
          </span>
        )}
      </span>
    </button>
  )
}

const DayCell = memo(DayCellComponent)

export default DayCell
