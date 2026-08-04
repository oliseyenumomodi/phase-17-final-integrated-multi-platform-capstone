export async function createRequest(input: {
  customerId: string
  siteId: string
  summary: string
  priority: string
}) {
  const response = await fetch(`${process.env.API_BASE_URL}/v1/requests`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'idempotency-key': crypto.randomUUID(),
    },
    body: JSON.stringify(input),
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`Request failed with ${response.status}`)
  return response.json()
}
