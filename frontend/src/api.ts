export interface RequestPayload {
  requester_id: string | null
  category: string
  description: string
  urgency: string
  pickup_location: string
  pickup_lat: number | null
  pickup_lng: number | null
  drop_location: string
  drop_lat: number | null
  drop_lng: number | null
  suggested_tip: number | null
}

export interface RequestItem extends RequestPayload {
  id: string
  status: string
  created_at: string
}

const API_BASE = 'http://localhost:4000/api'

export async function fetchRequests(): Promise<RequestItem[]> {
  const res = await fetch(`${API_BASE}/requests`)
  if (!res.ok) throw new Error('Failed to load requests')
  return res.json()
}

export async function createRequest(payload: RequestPayload): Promise<RequestItem> {
  const res = await fetch(`${API_BASE}/requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to create request')
  return res.json()
}

export async function acceptRequest(id: string, helperEmail: string): Promise<RequestItem> {
  const res = await fetch(`${API_BASE}/requests/${id}/accept`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ helper_email: helperEmail }),
  })
  if (!res.ok) throw new Error('Failed to accept request')
  return res.json()
}

export async function completeRequest(id: string, helperEmail: string): Promise<RequestItem> {
  const res = await fetch(`${API_BASE}/requests/${id}/complete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ helper_email: helperEmail }),
  })
  if (!res.ok) throw new Error('Failed to complete request')
  return res.json()
}

export async function fetchUserScore(email: string): Promise<number> {
  const res = await fetch(`${API_BASE}/auth/score?email=${encodeURIComponent(email)}`)
  if (!res.ok) throw new Error('Failed to fetch score')
  const body = await res.json()
  return typeof body.xp === 'number' ? body.xp : Number(body.xp || 0) || 0
}

export async function fetchRequestsOnRouteText(source: string, destination: string): Promise<RequestItem[]> {
  const res = await fetch(`${API_BASE}/requests/on-route-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source, destination }),
  })
  if (!res.ok) throw new Error('Failed to fetch on-route requests')
  return res.json()
}

export async function fetchRequestsOnRoute(
  sourceLat: number,
  sourceLng: number,
  destLat: number,
  destLng: number,
): Promise<RequestItem[]> {
  const res = await fetch(`${API_BASE}/requests/on-route`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      source_lat: sourceLat,
      source_lng: sourceLng,
      dest_lat: destLat,
      dest_lng: destLng,
    }),
  })
  if (!res.ok) throw new Error('Failed to fetch on-route requests')
  return res.json()
}
