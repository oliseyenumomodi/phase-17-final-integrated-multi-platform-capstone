export type EvidenceItem = {
  clientRequestId: string
  requestId: string
  technicianId: string
  note: string
  capturedAt: string
  attempts: number
  state: 'queued' | 'syncing' | 'attention'
}

export function afterFailure(item: EvidenceItem, status: number | null): EvidenceItem {
  const retryable = status === null || status === 408 || status === 429 || (status ?? 0) >= 500
  if (!retryable) return { ...item, state: 'attention' }
  const attempts = item.attempts + 1
  return { ...item, attempts, state: attempts >= 5 ? 'attention' : 'queued' }
}
