from __future__ import annotations
from dataclasses import dataclass
from datetime import datetime
from statistics import mean

@dataclass(frozen=True, slots=True)
class RequestMetric:
    created_at: datetime
    first_response_at: datetime | None
    completed_at: datetime | None
    reopened: bool

def first_response_minutes(items: list[RequestMetric]) -> float | None:
    values = [
        (item.first_response_at - item.created_at).total_seconds() / 60
        for item in items if item.first_response_at is not None
    ]
    return mean(values) if values else None

def completion_hours(items: list[RequestMetric]) -> float | None:
    values = [
        (item.completed_at - item.created_at).total_seconds() / 3600
        for item in items if item.completed_at is not None
    ]
    return mean(values) if values else None

def reopen_rate(items: list[RequestMetric]) -> float:
    return 0.0 if not items else sum(item.reopened for item in items) / len(items)
