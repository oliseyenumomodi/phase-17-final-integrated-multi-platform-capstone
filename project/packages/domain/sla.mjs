const priorityMinutes = Object.freeze({
  LOW: 1440,
  NORMAL: 480,
  HIGH: 120,
  URGENT: 30,
})

export function responseDeadline(createdAt, priority) {
  const minutes = priorityMinutes[priority]
  if (!minutes) throw new Error('Unknown priority')
  return new Date(new Date(createdAt).getTime() + minutes * 60_000)
}

export function slaState(createdAt, priority, firstResponseAt, now = new Date()) {
  const deadline = responseDeadline(createdAt, priority)
  if (firstResponseAt) {
    return new Date(firstResponseAt) <= deadline ? 'MET' : 'BREACHED'
  }
  const remaining = deadline.getTime() - new Date(now).getTime()
  if (remaining < 0) return 'BREACHED'
  if (remaining <= 30 * 60_000) return 'AT_RISK'
  return 'ON_TRACK'
}
