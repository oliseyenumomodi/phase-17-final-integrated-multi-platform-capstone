import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

test('OpenAPI requires idempotency key', () => {
  const source = fs.readFileSync(new URL('../services/api/openapi.yaml', import.meta.url), 'utf8')
  assert.match(source, /Idempotency-Key/)
  assert.match(source, /IDEMPOTENCY_MISMATCH/)
})

test('database protects evidence idempotency', () => {
  const schema = fs.readFileSync(new URL('../database/schema.sql', import.meta.url), 'utf8')
  assert.match(schema, /client_request_id text NOT NULL UNIQUE/)
})

test('final ecosystem includes all platform packages', () => {
  for (const path of ['apps/web','apps/mobile','apps/desktop','services/api','services/ai','analytics','database','infra']) {
    assert.equal(fs.existsSync(new URL(`../${path}`, import.meta.url)), true)
  }
})
