"""EN: OWASP API security tests covering secure headers, restrictive CORS, payload pollution, and anti-DoS bounds. | ES: Pruebas de seguridad OWASP API que cubren cabeceras seguras, CORS restrictivo, polucion de carga y limites anti-DoS."""

from datetime import UTC, datetime

from fastapi.testclient import TestClient

from domain.entities import (
    ComplianceStatus,
    EthicalAssessment,
    RiskTier,
)
from infrastructure.main import app
from infrastructure.repositories.in_memory_repository import InMemoryAssessmentRepository

client = TestClient(app)


def test_security_headers_present_on_api_responses() -> None:
    """EN: Every API endpoint includes defensive OWASP HTTP headers. | ES: Cada endpoint de API incluye cabeceras HTTP defensivas OWASP."""
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.headers.get("x-content-type-options") == "nosniff"
    assert response.headers.get("x-frame-options") == "DENY"
    assert response.headers.get("referrer-policy") == "strict-origin-when-cross-origin"
    assert "default-src 'none'" in (response.headers.get("content-security-policy") or "")
    assert "geolocation=()" in (response.headers.get("permissions-policy") or "")


def test_cors_blocks_untrusted_origin_and_allows_local_frontend() -> None:
    """EN: Restrictive CORS allowlist permits localhost:5173 and denies untrusted external origins. | ES: La lista blanca restrictiva de CORS permite localhost:5173 y rechaza origenes externos no confiables."""
    trusted = client.get("/api/v1/health", headers={"Origin": "http://localhost:5173"})
    assert trusted.status_code == 200
    assert trusted.headers.get("access-control-allow-origin") == "http://localhost:5173"
    assert trusted.headers.get("access-control-allow-credentials") != "true"

    untrusted = client.get("/api/v1/health", headers={"Origin": "https://evil.example.com"})
    assert untrusted.status_code == 200
    assert untrusted.headers.get("access-control-allow-origin") is None


def test_rejects_mass_assignment_unknown_fields() -> None:
    """EN: Unknown payload fields are rejected with 422 (extra='forbid'). | ES: Los campos desconocidos en el payload se rechazan con 422 (extra='forbid')."""
    payload = {
        "case_id": "cs-recruitment-llm-001",
        "selected_option_id": "opt-recruit-fairness-oversight",
        "user_rationale": "Valid rationale for testing mass assignment protection.",
        "is_admin": True,
    }
    response = client.post("/api/v1/decisions", json=payload)
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"


def test_rejects_oversized_rationale_and_framework_lists() -> None:
    """EN: Oversized rationale (>4000 chars) and excessive framework arrays (>32) are blocked against DoS. | ES: Justificaciones excesivas (>4000 caracteres) y listas de marcos (>32) son bloqueadas contra DoS."""
    huge_rationale = {
        "case_id": "cs-recruitment-llm-001",
        "selected_option_id": "opt-recruit-fairness-oversight",
        "user_rationale": "A" * 4001,
    }
    res_huge = client.post("/api/v1/decisions", json=huge_rationale)
    assert res_huge.status_code == 422

    too_many_frameworks = {
        "scenario_id": "cs-recruitment-llm-001",
        "frameworks": ["EU_AI_ACT"] * 33,
    }
    res_many = client.post("/api/v1/evaluations", json=too_many_frameworks)
    assert res_many.status_code == 422


def test_in_memory_repository_enforces_fifo_memory_bound() -> None:
    """EN: InMemoryAssessmentRepository evicts oldest entries when reaching max_entries. | ES: InMemoryAssessmentRepository desaloja las entradas mas antiguas al alcanzar max_entries."""
    repo = InMemoryAssessmentRepository(max_entries=3)
    for idx in range(5):
        repo.save(
            EthicalAssessment(
                id=f"eval-{idx}",
                scenario_id="sc-1",
                created_at=datetime.now(UTC),
                framework_assessments=[],
                overall_risk_tier=RiskTier.MINIMAL_RISK,
                overall_compliance=ComplianceStatus.COMPLIANT,
                executive_summary="ok",
            )
        )
    assert repo.get_by_id("eval-0") is None
    assert repo.get_by_id("eval-1") is None
    assert repo.get_by_id("eval-2") is not None
    assert repo.get_by_id("eval-4") is not None
