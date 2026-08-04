# Final Capstone Threat Model

## What are we working on?
A fictional service-operations ecosystem used by customers, technicians, staff and managers.

## What can go wrong?
- one customer reads another customer's request;
- an unassigned technician changes status;
- an offline evidence item is submitted twice;
- a malicious knowledge passage changes AI policy;
- sensitive information enters prompts or logs;
- a CI token or cloud credential is over-privileged;
- an invalid deployment passes without readiness;
- backup exists but cannot restore.

## What will we do?
Object-level policies, idempotency keys, versioned knowledge, sensitive-data escalation, minimum workflow permissions, protected environments, immutable digests, readiness gates and clean restore verification.

## Did we do a good job?
Execute access-control, duplicate-write, prompt-injection, sensitive-data, deployment rollback and restore tests. Map selected controls to OWASP ASVS 5.0.0.
