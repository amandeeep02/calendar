import styles from './WallCalendar.module.css'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function WeekdayLabels() {
  return (
    <div className={styles.weekdayRow} aria-hidden="true">
      {WEEKDAYS.map((day, index) => (
        <span
          key={day}
          className={index >= 5 ? styles.weekdayAccent : undefined}
        >
          {day}
        </span>
      ))}
    </div>
  )
}

export default WeekdayLabels
