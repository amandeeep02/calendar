import styles from './WallCalendar.module.css'

interface NotesPanelProps {
  notes: string
  characterLimit: number
  dateLabel: string
  onChange: (value: string) => void
}

function NotesPanel({ notes, characterLimit, dateLabel, onChange }: NotesPanelProps) {
  return (
    <aside className={styles.notesPanel}>
      <div className={styles.notesHeader}>
        <span className={styles.notesLabel}>Notes for {dateLabel}</span>
        <span className={styles.notesCount}>
          {notes.length}/{characterLimit}
        </span>
      </div>
      <textarea
        value={notes}
        onChange={(event) => onChange(event.target.value)}
        maxLength={characterLimit}
        placeholder={`Add events or notes for ${dateLabel}…\n(Each line becomes a separate event block)`}
        className={styles.notesTextarea}
      />
    </aside>
  )
}

export default NotesPanel
