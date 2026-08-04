export type RequestStatus =
  | 'OPEN'
  | 'TRIAGED'
  | 'ASSIGNED'
  | 'ACCEPTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CLOSED'
  | 'CANCELLED'

export type CreateServiceRequestInput = {
  customerId: string
  siteId: string
  assetId?: string
  summary: string
  priority?: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
}

export type ServiceRequestView = {
  requestId: string
  customerId: string
  siteId: string
  assetId: string | null
  summary: string
  priority: string
  status: RequestStatus
  assignedTechnicianId: string | null
  version: number
}

export type ApiError = {
  code: string
  message: string
  requestId: string
  fields?: Record<string, string>
}
