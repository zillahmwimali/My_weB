export type HobbyStatus = 'queued' | 'trying' | 'reviewed'

export type Hobby = {
  id: number
  name: string
  note: string | null
  suggested_by: string | null
  status: HobbyStatus
  review: string | null
  rating: number | null
  tried_on: string | null
}
