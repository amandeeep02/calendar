import type { ThemeMode } from '../../types/calendar'

import styles from './WallCalendar.module.css'

interface MonthHeaderProps {
  monthLabel: string
  onPrevious: () => void
  onNext: () => void
  themeMode: ThemeMode
  onCycleTheme: () => void
  navDisabled: boolean
}

const THEME_LABELS: Record<ThemeMode, string> = {
  auto: 'Auto',
  ocean: 'Ocean Blue',
  forest: 'Forest Green',
  terracotta: 'Terracotta',
}

function MonthHeader({
  monthLabel,
  onPrevious,
  onNext,
  themeMode,
  onCycleTheme,
  navDisabled,
}: MonthHeaderProps) {
  const parts = monthLabel.split(' ')
  const month = parts[0]
  const year = parts[1] || ''

  return (
    <header className={styles.monthHeader}>
      <div className={styles.monthTitleBlock}>
        <h1 className={styles.monthName}>{month}</h1>
        <h2 className={styles.yearName}>{year}</h2>
      </div>

      <div className={styles.monthNav}>
        <button
          type="button"
          className={styles.navButton}
          onClick={onPrevious}
          aria-label="Navigate to previous month"
          disabled={navDisabled}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          onClick={onCycleTheme}
          className={styles.themeToggle}
          aria-label={`Accent mode: ${THEME_LABELS[themeMode]}. Cycle theme`}
        >
          {THEME_LABELS[themeMode]}
        </button>
        <button
          type="button"
          className={styles.navButton}
          onClick={onNext}
          aria-label="Navigate to next month"
          disabled={navDisabled}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </header>
  )
}

export default MonthHeader
