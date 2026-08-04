# Power BI-Compatible Semantic Model

## Fact tables
- FactServiceRequest
- FactStatusEvent
- FactCompletionEvidence

## Dimensions
- DimDate
- DimOrganisation
- DimSite
- DimTechnician
- DimStatus
- DimPriority

## Required measures
- Requests Created
- Open Backlog
- Completed Requests
- Average First Response Minutes
- Average Completion Hours
- SLA At-Risk Requests
- Reassignment Rate
- Reopen Rate
- Completion Evidence Rate

All dashboard totals must reconcile with SQL views and the approved pilot dataset.
