import styles from './WallCalendar.module.css'

interface RangeSummaryBadgeProps {
  summary: string
  notePreview: string | null
  onClear: () => void
}

function RangeSummaryBadge({
  summary,
  notePreview,
  onClear,
}: RangeSummaryBadgeProps) {
  return (
    <div className={styles.rangeSummaryBadge}>
      <div>
        <strong>{summary}</strong>
        {notePreview ? <p>{notePreview}</p> : null}
      </div>
      <button type="button" onClick={onClear} className={styles.clearRangeButton} aria-label="Clear selected range">
        ×
      </button>
    </div>
  )
}

export default RangeSummaryBadge
