// "2027-01-14" → "14 Jan 2027". These dates have no time of day, so format
// them in UTC to stop the visitor's time zone shifting them a day back.
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(isoDate))
}
