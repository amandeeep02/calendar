const DAY_IN_MS = 24 * 60 * 60 * 1000

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function isSameDay(left: Date | null, right: Date | null) {
  if (!left || !right) {
    return false
  }

  return startOfDay(left).getTime() === startOfDay(right).getTime()
}

export function isToday(date: Date) {
  return isSameDay(date, new Date())
}

export function addDays(date: Date, amount: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
}

export function getMonthLabel(year: number, month: number) {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month, 1))
}

export function getShortDateLabel(date: Date) {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function getDaysBetween(start: Date, end: Date) {
  const startTime = startOfDay(start).getTime()
  const endTime = startOfDay(end).getTime()
  return Math.round((endTime - startTime) / DAY_IN_MS) + 1
}

export function getDatesInRange(start: Date, end: Date) {
  const dates: Date[] = []
  const current = startOfDay(start)
  const endMs = startOfDay(end).getTime()
  while (current.getTime() <= endMs) {
    dates.push(new Date(current))
    current.setDate(current.getDate() + 1)
  }
  return dates
}

export function formatRange(start: Date, end: Date) {
  return `${getShortDateLabel(start)} -> ${getShortDateLabel(end)}`
}

export function formatStorageMonth(year: number, month: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}`
}

export function formatStorageDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function clampText(text: string, maxLength: number) {
  return text.length > maxLength ? text.slice(0, maxLength) : text
}
