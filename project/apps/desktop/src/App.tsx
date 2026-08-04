import { useMemo, useState } from 'react'

type RequestItem = {
  id: string
  summary: string
  site: string
  status: string
  sla: string
}

const initial: RequestItem[] = [
  { id: 'REQ-1001', summary: 'Air conditioner is not cooling', site: 'Head Office', status: 'ASSIGNED', sla: 'AT_RISK' },
  { id: 'REQ-1002', summary: 'Loading-bay light is faulty', site: 'Warehouse', status: 'ACCEPTED', sla: 'ON_TRACK' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(
    () => initial.filter((item) => `${item.id} ${item.summary} ${item.site}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  )
  return (
    <main>
      <h1>BrightPath Operations Desk</h1>
      <label>
        Search requests
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <table>
        <thead><tr><th>Reference</th><th>Site</th><th>Summary</th><th>Status</th><th>SLA</th></tr></thead>
        <tbody>{filtered.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td><td>{item.site}</td><td>{item.summary}</td><td>{item.status}</td><td>{item.sla}</td>
          </tr>
        ))}</tbody>
      </table>
    </main>
  )
}
