"""EN: Performance and scalability benchmarks for multi-framework evaluation and API throughput. | ES: Benchmarks de rendimiento y escalabilidad para evaluacion multimarco y latencia de API."""

import statistics
import time

from fastapi.testclient import TestClient

from application.evaluators.composite_evaluator import CompositeEvaluator
from domain.entities import FrameworkType, LinguisticArtifact, Scenario, TaskType
from domain.frameworks import build_default_evaluators
from infrastructure.main import app

client = TestClient(app)


def _build_synthetic_scenario(artifact_count: int) -> Scenario:
    """EN: Build a synthetic scenario with N alternating dialectal artifacts. | ES: Construir un escenario sintetico con N artefactos dialectales alternados."""
    artifacts = [
        LinguisticArtifact(
            text_sample=f"Synthetic candidate statement #{i}",
            dialect_or_variety="AAVE" if i % 2 == 0 else "SAE",
            protected_attribute="dialect_group_a" if i % 2 == 0 else "dialect_group_b",
            expected_output="QUALIFIED",
            observed_output="QUALIFIED" if i % 3 != 0 else "REJECTED",
            confidence_score=0.82,
        )
        for i in range(artifact_count)
    ]
    return Scenario(
        id=f"bench-scenario-{artifact_count}",
        title="Benchmark Recruitment Corpus",
        description="Synthetic benchmark scenario measuring multi-framework evaluation throughput.",
        domain_category="recruitment",
        task_type=TaskType.TEXT_CLASSIFICATION,
        artifacts=artifacts,
        metadata={
            "provenance_verified": True,
            "explainability_enabled": True,
            "confidence_scores_visible": True,
            "human_in_the_loop": True,
            "toxicity_exposure_rate": 0.02,
        },
    )


def test_benchmark_composite_15_frameworks_latency() -> None:
    """EN: Evaluating a standard scenario across all 15 frameworks maintains low median (<25ms) and p95 (<60ms) latency. | ES: Evaluar un escenario estandar contra los 15 marcos mantiene baja latencia mediana (<25ms) y p95 (<60ms)."""
    composite = CompositeEvaluator(evaluators=build_default_evaluators())
    scenario = _build_synthetic_scenario(20)
    all_frameworks = [ft.value for ft in FrameworkType]

    # Warm-up pass
    composite.evaluate_scenario(scenario, all_frameworks)

    timings_ms: list[float] = []
    for _ in range(30):
        start = time.perf_counter()
        result = composite.evaluate_scenario(scenario, all_frameworks)
        elapsed_ms = (time.perf_counter() - start) * 1000.0
        assert len(result.framework_assessments) == 15
        timings_ms.append(elapsed_ms)

    median_ms = statistics.median(timings_ms)
    sorted_timings = sorted(timings_ms)
    p95_ms = sorted_timings[int(len(sorted_timings) * 0.95)]

    assert median_ms < 25.0, f"Median 15-framework latency {median_ms:.2f}ms exceeded 25ms budget"
    assert p95_ms < 60.0, f"P95 15-framework latency {p95_ms:.2f}ms exceeded 60ms budget"


def test_benchmark_large_corpus_linear_scaling() -> None:
    """EN: Evaluating 1,000 linguistic artifacts across all 15 frameworks stays under 150ms and scales sub-quadratically. | ES: Evaluar 1.000 artefactos linguisticos contra los 15 marcos se mantiene bajo 150ms y escala de forma subcuadratica."""
    composite = CompositeEvaluator(evaluators=build_default_evaluators())
    all_frameworks = [ft.value for ft in FrameworkType]

    scenario_100 = _build_synthetic_scenario(100)
    scenario_1000 = _build_synthetic_scenario(1000)

    # Warm-up
    composite.evaluate_scenario(scenario_100, all_frameworks)

    t0 = time.perf_counter()
    res_100 = composite.evaluate_scenario(scenario_100, all_frameworks)
    elapsed_100_ms = (time.perf_counter() - t0) * 1000.0

    t1 = time.perf_counter()
    res_1000 = composite.evaluate_scenario(scenario_1000, all_frameworks)
    elapsed_1000_ms = (time.perf_counter() - t1) * 1000.0

    assert len(res_100.framework_assessments) == 15
    assert len(res_1000.framework_assessments) == 15
    assert elapsed_1000_ms < 150.0, f"1,000-artifact evaluation took {elapsed_1000_ms:.2f}ms (>150ms budget)"
    # Guard against accidental O(N^2) regressions across 10x input growth
    assert elapsed_1000_ms < max(elapsed_100_ms * 30.0, 40.0)


def test_benchmark_end_to_end_decision_api_latency() -> None:
    """EN: End-to-end HTTP POST /api/v1/decisions across all 15 frameworks completes with median latency <50ms. | ES: POST /api/v1/decisions de extremo a extremo contra los 15 marcos se completa con latencia mediana <50ms."""
    payload = {
        "case_id": "cs-recruitment-llm-001",
        "selected_option_id": "opt-recruit-fairness-oversight",
        "user_rationale": "Comprehensive counterfactual fairness augmentation with dual human oversight.",
        "frameworks": [ft.value for ft in FrameworkType],
    }

    # Warm-up request
    warm = client.post("/api/v1/decisions", json=payload)
    assert warm.status_code == 201

    timings_ms: list[float] = []
    for _ in range(15):
        start = time.perf_counter()
        response = client.post("/api/v1/decisions", json=payload)
        elapsed_ms = (time.perf_counter() - start) * 1000.0
        assert response.status_code == 201
        assert len(response.json()["framework_assessments"]) == 15
        timings_ms.append(elapsed_ms)

    median_ms = statistics.median(timings_ms)
    assert median_ms < 50.0, f"Median HTTP decision evaluation latency {median_ms:.2f}ms exceeded 50ms budget"
