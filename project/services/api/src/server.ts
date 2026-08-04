import Fastify from 'fastify'
import { randomUUID } from 'node:crypto'
import { InMemoryRequestRepository } from './repository.js'

const app = Fastify({ logger: true })
const repository = new InMemoryRequestRepository()
const idempotency = new Map<string, { fingerprint: string; requestId: string }>()

app.addHook('onRequest', async (request, reply) => {
  const requestId = String(request.headers['x-request-id'] ?? randomUUID())
  reply.header('x-request-id', requestId)
})

app.get('/health', async () => ({ ok: true, service: 'brightpath-api' }))

app.post('/v1/requests', async (request, reply) => {
  const body = request.body as {
    customerId?: string
    siteId?: string
    summary?: string
    priority?: string
  }
  if (!body.customerId || !body.siteId || !body.summary || body.summary.trim().length < 5) {
    return reply.code(400).send({ code: 'INVALID_REQUEST', message: 'Required fields are invalid.' })
  }

  const key = String(request.headers['idempotency-key'] ?? '')
  if (!key) return reply.code(400).send({ code: 'IDEMPOTENCY_REQUIRED', message: 'Idempotency-Key is required.' })

  const fingerprint = JSON.stringify(body)
  const previous = idempotency.get(key)
  if (previous) {
    if (previous.fingerprint !== fingerprint) {
      return reply.code(409).send({ code: 'IDEMPOTENCY_MISMATCH', message: 'Key was reused with different input.' })
    }
    return reply.code(200).send(await repository.find(previous.requestId))
  }

  const value = {
    requestId: `REQ-${Date.now()}`,
    customerId: body.customerId,
    siteId: body.siteId,
    summary: body.summary.trim(),
    priority: body.priority ?? 'NORMAL',
    status: 'OPEN',
    assignedTechnicianId: null,
    version: 1,
  }
  await repository.save(value)
  idempotency.set(key, { fingerprint, requestId: value.requestId })
  return reply.code(201).send(value)
})

app.get('/v1/requests/:requestId', async (request, reply) => {
  const { requestId } = request.params as { requestId: string }
  const value = await repository.find(requestId)
  if (!value) return reply.code(404).send({ code: 'NOT_FOUND', message: 'Request not found.' })
  return value
})

app.listen({ host: '0.0.0.0', port: Number(process.env.PORT ?? 8000) })
