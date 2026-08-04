'use client'

import { useState } from 'react'
import { createRequest } from '../../../lib/api'

export default function NewRequestPage() {
  const [summary, setSummary] = useState('')
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (pending) return
    setPending(true)
    setMessage('')
    try {
      const result = await createRequest({
        customerId: 'CUSTOMER-001',
        siteId: 'SITE-001',
        summary,
        priority: 'NORMAL',
      })
      setMessage(`Created ${result.requestId}`)
      setSummary('')
    } catch {
      setMessage('The request could not be created. Please retry or contact support.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <h1>Create service request</h1>
      <label htmlFor="summary">Describe the issue</label>
      <textarea
        id="summary"
        value={summary}
        onChange={(event) => setSummary(event.target.value)}
        minLength={5}
        required
      />
      <button disabled={pending}>{pending ? 'Submitting…' : 'Submit request'}</button>
      <p aria-live="polite">{message}</p>
    </form>
  )
}
