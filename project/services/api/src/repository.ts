export type RecordValue = {
  requestId: string
  customerId: string
  siteId: string
  summary: string
  priority: string
  status: string
  assignedTechnicianId: string | null
  version: number
}

export interface RequestRepository {
  save(value: RecordValue): Promise<void>
  find(requestId: string): Promise<RecordValue | null>
  list(): Promise<RecordValue[]>
}

export class InMemoryRequestRepository implements RequestRepository {
  private readonly items = new Map<string, RecordValue>()

  async save(value: RecordValue) {
    this.items.set(value.requestId, structuredClone(value))
  }

  async find(requestId: string) {
    const value = this.items.get(requestId)
    return value ? structuredClone(value) : null
  }

  async list() {
    return [...this.items.values()].map((value) => structuredClone(value))
  }
}
