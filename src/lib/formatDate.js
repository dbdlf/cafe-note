const formatter = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long' })

export function formatDate(date) {
  return formatter.format(date)
}
