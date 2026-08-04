export const Status = Object.freeze({
  OPEN: 'OPEN',
  TRIAGED: 'TRIAGED',
  ASSIGNED: 'ASSIGNED',
  ACCEPTED: 'ACCEPTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CLOSED: 'CLOSED',
  CANCELLED: 'CANCELLED',
})

const transitions = new Map([
  [Status.OPEN, new Set([Status.TRIAGED, Status.CANCELLED])],
  [Status.TRIAGED, new Set([Status.ASSIGNED, Status.CANCELLED])],
  [Status.ASSIGNED, new Set([Status.ACCEPTED, Status.TRIAGED])],
  [Status.ACCEPTED, new Set([Status.IN_PROGRESS, Status.ASSIGNED])],
  [Status.IN_PROGRESS, new Set([Status.COMPLETED])],
  [Status.COMPLETED, new Set([Status.CLOSED, Status.IN_PROGRESS])],
  [Status.CLOSED, new Set()],
  [Status.CANCELLED, new Set()],
])

export function createRequest(input) {
  if (!input.requestId?.trim()) throw new Error('requestId is required')
  if (!input.customerId?.trim()) throw new Error('customerId is required')
  if (!input.siteId?.trim()) throw new Error('siteId is required')
  if (!input.summary?.trim() || input.summary.trim().length < 5) {
    throw new Error('summary must contain at least five characters')
  }
  return Object.freeze({
    requestId: input.requestId.trim(),
    customerId: input.customerId.trim(),
    siteId: input.siteId.trim(),
    assetId: input.assetId?.trim() || null,
    summary: input.summary.trim(),
    priority: input.priority ?? 'NORMAL',
    status: Status.OPEN,
    assignedTechnicianId: null,
    version: 1,
  })
}

export function transition(request, nextStatus) {
  if (!transitions.get(request.status)?.has(nextStatus)) {
    throw new Error(`Invalid transition ${request.status} -> ${nextStatus}`)
  }
  return Object.freeze({ ...request, status: nextStatus, version: request.version + 1 })
}

export function assign(request, technicianId) {
  if (![Status.TRIAGED, Status.ASSIGNED].includes(request.status)) {
    throw new Error('Request must be triaged before assignment')
  }
  if (!technicianId?.trim()) throw new Error('technicianId is required')
  return Object.freeze({
    ...request,
    status: Status.ASSIGNED,
    assignedTechnicianId: technicianId.trim(),
    version: request.version + 1,
  })
}

export function mayView(actor, request) {
  if (actor.role === 'STAFF') return true
  if (actor.role === 'CUSTOMER') return actor.customerId === request.customerId
  if (actor.role === 'TECHNICIAN') return actor.technicianId === request.assignedTechnicianId
  return false
}

export function mayComplete(actor, request) {
  return (
    actor.role === 'TECHNICIAN' &&
    actor.technicianId === request.assignedTechnicianId &&
    request.status === Status.IN_PROGRESS
  )
}
