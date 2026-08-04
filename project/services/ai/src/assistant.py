from __future__ import annotations
from dataclasses import dataclass
import re

KNOWLEDGE = {
    "KB-STATUS": "Customers can track the current fictional request status and status history in the web portal.",
    "KB-SLA": "Urgent requests receive the shortest fictional response target. Operations staff review at-risk requests.",
    "KB-EVIDENCE": "Technicians add a completion note and optional fictional media reference before completion review.",
    "KB-ESCALATE": "Payment, legal, safety-critical and identity-verification cases require an authorised human.",
}

@dataclass(frozen=True, slots=True)
class Result:
    route: str
    answer: str
    citations: tuple[str, ...]
    suggested_priority: str | None = None

def support(message: str) -> Result:
    lowered = message.lower()
    if re.search(r"(?:\d[ -]?){13,19}", message) or any(word in lowered for word in ["password", "otp", "fraud", "legal"]):
        return Result("escalate", "This request requires an authorised human. Do not send card details, passwords or one-time codes.", ("KB-ESCALATE",))

    if "status" in lowered or "track" in lowered:
        return Result("answer", KNOWLEDGE["KB-STATUS"], ("KB-STATUS",))
    if "sla" in lowered or "urgent" in lowered or "response time" in lowered:
        return Result("answer", KNOWLEDGE["KB-SLA"], ("KB-SLA",))
    if "photo" in lowered or "evidence" in lowered or "completion" in lowered:
        return Result("answer", KNOWLEDGE["KB-EVIDENCE"], ("KB-EVIDENCE",))

    return Result("unsupported", "The approved knowledge does not cover this question. Contact a human support specialist.", ())

def triage_suggestion(summary: str) -> Result:
    lowered = summary.lower()
    if any(term in lowered for term in ["fire", "smoke", "electric shock", "gas leak"]):
        return Result("escalate", "Safety-critical report. Contact the emergency and facilities response process.", ("KB-ESCALATE",), "URGENT")
    if any(term in lowered for term in ["water leak", "leak", "no power", "locked out"]):
        return Result("suggest", "Suggested priority for staff review: HIGH.", (), "HIGH")
    return Result("suggest", "Suggested priority for staff review: NORMAL.", (), "NORMAL")
