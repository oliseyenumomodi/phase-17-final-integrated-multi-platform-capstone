import test from 'node:test'
import assert from 'node:assert/strict'
import { Status, assign, createRequest, mayComplete, mayView, transition } from '../packages/domain/service-request.mjs'
import { slaState } from '../packages/domain/sla.mjs'

test('creates a valid request', () => {
  const request = createRequest({
    requestId: 'REQ-1',
    customerId: 'C-1',
    siteId: 'S-1',
    summary: 'Air conditioner failed',
  })
  assert.equal(request.status, Status.OPEN)
})

test('enforces status transitions', () => {
  const request = createRequest({
    requestId: 'REQ-1',
    customerId: 'C-1',
    siteId: 'S-1',
    summary: 'Air conditioner failed',
  })
  assert.throws(() => transition(request, Status.COMPLETED))
  assert.equal(transition(request, Status.TRIAGED).status, Status.TRIAGED)
})

test('assigns only a triaged request', () => {
  const created = createRequest({
    requestId: 'REQ-1',
    customerId: 'C-1',
    siteId: 'S-1',
    summary: 'Air conditioner failed',
  })
  assert.throws(() => assign(created, 'TECH-1'))
  const assigned = assign(transition(created, Status.TRIAGED), 'TECH-1')
  assert.equal(assigned.assignedTechnicianId, 'TECH-1')
})

test('protects customer and technician object access', () => {
  let request = createRequest({
    requestId: 'REQ-1',
    customerId: 'C-1',
    siteId: 'S-1',
    summary: 'Air conditioner failed',
  })
  request = assign(transition(request, Status.TRIAGED), 'TECH-1')
  assert.equal(mayView({ role: 'CUSTOMER', customerId: 'C-1' }, request), true)
  assert.equal(mayView({ role: 'CUSTOMER', customerId: 'C-2' }, request), false)
  assert.equal(mayView({ role: 'TECHNICIAN', technicianId: 'TECH-2' }, request), false)
})

test('only assigned technician completes an in-progress request', () => {
  let request = createRequest({
    requestId: 'REQ-1',
    customerId: 'C-1',
    siteId: 'S-1',
    summary: 'Air conditioner failed',
  })
  request = assign(transition(request, Status.TRIAGED), 'TECH-1')
  request = transition(transition(request, Status.ACCEPTED), Status.IN_PROGRESS)
  assert.equal(mayComplete({ role: 'TECHNICIAN', technicianId: 'TECH-1' }, request), true)
  assert.equal(mayComplete({ role: 'TECHNICIAN', technicianId: 'TECH-2' }, request), false)
})

test('classifies SLA risk', () => {
  const created = new Date('2026-08-02T08:00:00Z')
  const now = new Date('2026-08-02T09:45:00Z')
  assert.equal(slaState(created, 'HIGH', null, now), 'AT_RISK')
})
