# BrightPath Integrated Architecture

```mermaid
flowchart LR
  C[Customer Web] --> API[Shared API]
  T[Technician Mobile] --> API
  S[Staff Desktop] --> API
  API --> DB[(PostgreSQL)]
  API --> EVENTS[Status Events]
  EVENTS --> ANALYTICS[Analytics Pipeline]
  ANALYTICS --> DASH[Operations Dashboard]
  C --> AI[Grounded Support Assistant]
  S --> AI
  AI --> KB[(Approved Knowledge)]
  AI --> HUMAN[Human Escalation]
  API --> OBS[Metrics Logs Traces]
  AI --> OBS
```

## Trust boundaries
- Public clients to API.
- API to database.
- Mobile offline queue to synchronisation endpoint.
- Model provider outside the trusted domain.
- CI workflow to cloud identity.
- Operations users to approved export path.

## Data ownership
The API and PostgreSQL service own operational state. Analytics and AI consume approved projections and knowledge; they do not independently change service-request priority or status.
