export function formatDatetime(datetime: string) {
  return new Intl.DateTimeFormat('cs-CZ', {
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(new Date(datetime));
}
