"""EN: API integration tests validating FastAPI HTTP endpoints and error handling. | ES: Pruebas de integracion de API que validan los puntos finales HTTP de FastAPI y el manejo de errores."""

from fastapi.testclient import TestClient

from domain.entities import BindingLevel, FrameworkRegion, FrameworkType, Scenario, TaskType
from domain.frameworks import build_default_evaluators
from infrastructure.main import app

client = TestClient(app)


def test_health_endpoint() -> None:
    """EN: Test GET /api/v1/health returns 200 and healthy status. | ES: Probar que GET /api/v1/health retorne 200 y estado saludable."""
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "Clean Architecture" in data["architecture"]


def test_frameworks_endpoint() -> None:
    """EN: Test GET /api/v1/frameworks returns list of supported frameworks. | ES: Probar que GET /api/v1/frameworks retorne la lista de marcos soportados."""
    response = client.get("/api/v1/frameworks")
    assert response.status_code == 200
    frameworks = response.json()
    assert len(frameworks) == 15
    assert {f["id"] for f in frameworks} == {ft.value for ft in FrameworkType}
    for f in frameworks:
        assert f["name"] and f["jurisdiction"] and f["focus_areas"]
        assert f["region"] in {r.value for r in FrameworkRegion}
        assert f["binding_level"] in {b.value for b in BindingLevel}
        assert isinstance(f["document_url"], str) and f["document_url"].startswith("https://")


def test_reference_frameworks_endpoint() -> None:
    """EN: Test GET /api/v1/frameworks/reference returns global consultation legislation across all regions. | ES: Probar que GET /api/v1/frameworks/reference retorne la legislacion global de consulta en todas las regiones."""
    response = client.get("/api/v1/frameworks/reference")
    assert response.status_code == 200
    items = response.json()
    assert len(items) >= 15
    regions_covered = {item["region"] for item in items}
    assert regions_covered == {r.value for r in FrameworkRegion}
    for item in items:
        assert item["id"] and item["name"] and item["jurisdiction"]
        assert item["year"] and item["summary"] and item["official_reference"]
        assert item["binding_level"] in {b.value for b in BindingLevel}
        assert isinstance(item["document_url"], str) and item["document_url"].startswith("https://")


def test_frameworks_endpoint_matches_evaluator_metadata() -> None:
    """EN: Catalogue region and binding level match what each evaluator reports. | ES: La region y el nivel de vinculacion del catalogo coinciden con lo que informa cada evaluador."""
    catalogue = {f["id"]: f for f in client.get("/api/v1/frameworks").json()}
    scenario = Scenario(
        id="catalogue-check",
        title="Catalogue check",
        description="Neutral scenario.",
        domain_category="general",
        task_type=TaskType.TEXT_CLASSIFICATION,
        artifacts=[],
    )
    for evaluator in build_default_evaluators():
        assessment = evaluator.evaluate(scenario)
        entry = catalogue[evaluator.framework.value]
        assert assessment.region is not None
        assert entry["region"] == assessment.region.value
        assert entry["binding_level"] == assessment.binding_level.value


# EN: Case Studies Endpoint Tests | ES: Pruebas de Puntos Finales de Casos de Estudio


def test_get_cases_endpoint() -> None:
    """EN: Test GET /api/v1/cases returns the three complex NLP case studies. | ES: Probar que GET /api/v1/cases retorne los tres casos de estudio complejos de NLP."""
    response = client.get("/api/v1/cases")
    assert response.status_code == 200
    cases = response.json()
    assert len(cases) == 3
    case_ids = [c["id"] for c in cases]
    assert "cs-recruitment-llm-001" in case_ids
    assert "cs-forensic-stylometry-002" in case_ids
    assert "cs-dataset-provenance-003" in case_ids


def test_get_case_detail_success() -> None:
    """EN: Test GET /api/v1/cases/{id} returns complete case study specification. | ES: Probar que GET /api/v1/cases/{id} retorne la especificacion completa del caso de estudio."""
    response = client.get("/api/v1/cases/cs-recruitment-llm-001")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == "cs-recruitment-llm-001"
    assert len(data["decision_options"]) == 3
    assert "FAIRNESS" in data["baseline_matrix"]
    assert len(data["linguistic_artifacts"]) == 4


def test_get_case_detail_not_found() -> None:
    """EN: Test GET /api/v1/cases/{id} returns 404 for missing case study. | ES: Probar que GET /api/v1/cases/{id} retorne 404 para caso de estudio faltante."""
    response = client.get("/api/v1/cases/unknown-case-id")
    assert response.status_code == 404
    data = response.json()
    assert "error" in data
    assert data["error"]["code"] == "CASE_STUDY_NOT_FOUND"


# EN: Decision Submission Endpoint Tests | ES: Pruebas de Punto Final de Envio de Decisiones


def test_submit_decision_endpoint_success() -> None:
    """EN: Test POST /api/v1/decisions successfully evaluates decision impact. | ES: Probar que POST /api/v1/decisions evalue exitosamente el impacto de la decision."""
    payload = {
        "case_id": "cs-recruitment-llm-001",
        "selected_option_id": "opt-recruit-fairness-oversight",
        "user_rationale": "Mandatory human recruiter oversight with counterfactual fairness audit.",
        "frameworks": ["EU_AI_ACT", "IEEE_7000_SERIES"],
    }
    response = client.post("/api/v1/decisions", json=payload)
    assert response.status_code == 201

    data = response.json()
    assert data["case_id"] == "cs-recruitment-llm-001"
    assert data["selected_option"]["id"] == "opt-recruit-fairness-oversight"
    assert "matrix" in data
    assert data["matrix"]["fairness"]["delta"] > 0
    assert len(data["framework_assessments"]) == 2
    assert len(data["trade_off_analysis"]) > 20
    assert len(data["recommendations"]) > 0

    # EN: Test GET /api/v1/evaluations/{id} retrieves saved result | ES: Probar que GET /api/v1/evaluations/{id} recupere el resultado guardado
    decision_id = data["decision_id"]
    eval_response = client.get(f"/api/v1/evaluations/{decision_id}")
    assert eval_response.status_code == 200
    eval_data = eval_response.json()
    assert eval_data["decision_id"] == decision_id


def test_get_evaluation_not_found() -> None:
    """EN: Test GET /api/v1/evaluations/{id} returns 404 for unknown evaluation. | ES: Probar que GET /api/v1/evaluations/{id} retorne 404 para evaluacion desconocida."""
    response = client.get("/api/v1/evaluations/unknown-eval-12345")
    assert response.status_code == 404


# EN: Scenarios Compatibility Tests | ES: Pruebas de Compatibilidad de Escenarios


def test_list_scenarios_endpoint() -> None:
    """EN: Test GET /api/v1/scenarios retrieves scenarios. | ES: Probar que GET /api/v1/scenarios recupere los escenarios."""
    response = client.get("/api/v1/scenarios")
    assert response.status_code == 200
    scenarios = response.json()
    assert len(scenarios) >= 3


def test_get_single_scenario_success() -> None:
    """EN: Test GET /api/v1/scenarios/{id} returns scenario detail. | ES: Probar que GET /api/v1/scenarios/{id} retorne el detalle del escenario."""
    response = client.get("/api/v1/scenarios/cs-recruitment-llm-001")
    assert response.status_code == 200
    scenario = response.json()
    assert scenario["id"] == "cs-recruitment-llm-001"
    assert len(scenario["artifacts"]) > 0


def test_evaluate_scenario_success() -> None:
    """EN: Test POST /api/v1/evaluations executes assessment and returns 201. | ES: Probar que POST /api/v1/evaluations ejecute la evaluacion y retorne 201."""
    payload = {
        "scenario_id": "cs-recruitment-llm-001",
        "frameworks": ["EU_AI_ACT", "IEEE_7000_SERIES"],
    }
    response = client.post("/api/v1/evaluations", json=payload)
    assert response.status_code == 201
    assessment = response.json()
    assert assessment["scenario_id"] == "cs-recruitment-llm-001"
    assert len(assessment["framework_assessments"]) == 2


def test_evaluate_scenario_exposes_regional_fields() -> None:
    """EN: Test evaluation response exposes region, binding level and alignment status. | ES: Probar que la respuesta de evaluacion exponga region, nivel de vinculacion y estado de alineacion."""
    payload = {
        "scenario_id": "cs-recruitment-llm-001",
        "frameworks": ["EU_AI_ACT", "NIST_AI_RMF", "IEEE_7000_SERIES"],
    }
    response = client.post("/api/v1/evaluations", json=payload)
    assert response.status_code == 201

    by_framework = {fa["framework"]: fa for fa in response.json()["framework_assessments"]}
    assert set(by_framework) == {"EU_AI_ACT", "NIST_AI_RMF", "IEEE_7000_SERIES"}

    eu = by_framework["EU_AI_ACT"]
    assert eu["region"] == "EUROPE"
    assert eu["binding_level"] == "LEGALLY_BINDING"
    assert eu["alignment_status"] is None

    nist = by_framework["NIST_AI_RMF"]
    assert nist["region"] == "AMERICAS"
    assert nist["binding_level"] == "VOLUNTARY_STANDARD"
    assert nist["alignment_status"] is not None

    ieee = by_framework["IEEE_7000_SERIES"]
    assert ieee["region"] == "INTERNATIONAL"
    assert ieee["binding_level"] == "VOLUNTARY_STANDARD"
    assert ieee["alignment_status"] is not None


def test_evaluate_scenario_defaults_to_all_frameworks() -> None:
    """EN: Omitting frameworks evaluates against every supported framework. | ES: Omitir los marcos evalua contra todos los marcos soportados."""
    response = client.post("/api/v1/evaluations", json={"scenario_id": "cs-recruitment-llm-001"})
    assert response.status_code == 201

    evaluated = {fa["framework"] for fa in response.json()["framework_assessments"]}
    assert evaluated == {ft.value for ft in FrameworkType}
