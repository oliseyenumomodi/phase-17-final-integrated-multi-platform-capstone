# BrightPath Integrated Service Operations Ecosystem

A fictional final-capstone reference implementation.

## Users and platforms
- Customers use the web portal to create and track service requests.
- Technicians use the mobile application to receive jobs and queue completion evidence offline.
- Operations staff use the desktop application to triage, assign, monitor and export approved records.
- Managers use the analytics dashboard.
- Customers and staff may use the grounded support assistant.
- All platforms use the same backend contracts and PostgreSQL source of truth.

## Domain
Organisation, site, asset, service request, assignment, technician, evidence, status event and SLA policy.

## Safety
No real identity, customer, employee, location, payment or confidential company information is included.

## Validation
The pack includes dependency-light Node and Python tests. Full framework builds require installing the documented dependencies.
