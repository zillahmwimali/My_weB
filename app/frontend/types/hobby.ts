// Mirrors Hobby#public_attributes in app/models/hobby.rb.
// Only statuses that visitors can see ever reach the frontend.
export type HobbyStatus = 'queued' | 'trying' | 'reviewed'

export type Hobby = {
  id: number
  name: string
  note: string | null
  suggested_by: string | null
  status: HobbyStatus
  review: string | null
  rating: number | null
  /** ISO date, e.g. "2027-01-14"; only set once reviewed */
  tried_on: string | null
}
