import { beforeEach, describe, expect, it } from "vitest";
import { DecisionPaneComponent } from "../components/decision_pane.ts";
import { WorldMapDashboardComponent } from "../components/world_map_dashboard.ts";
import { actions, appStore } from "../state/store.ts";
import { CaseStudy, FrameworkInfo, ReferenceFrameworkInfo } from "../types/index.ts";

const SAMPLE_FRAMEWORKS: FrameworkInfo[] = [
  {
    id: "EU_AI_ACT",
    name: "EU Artificial Intelligence Act",
    jurisdiction: "European Union",
    region: "EUROPE",
    binding_level: "LEGALLY_BINDING",
    focus_areas: ["High-risk AI"],
    document_url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
  },
];

const SAMPLE_REFERENCES: ReferenceFrameworkInfo[] = [
  {
    id: "REF_SPAIN_AESIA",
    name: "Spain Royal Decree 729/2023",
    jurisdiction: "Spain",
    region: "EUROPE",
    binding_level: "LEGALLY_BINDING",
    year: "2023",
    summary: "Establishes AESIA.",
    official_reference: "BOE",
    document_url: "https://www.boe.es/eli/es/rd/2023/08/22/729",
  },
];

const SAMPLE_CASE: CaseStudy = {
  id: "cs-recruitment-llm-001",
  title: "LLM Demographic Bias",
  nlp_domain: "Recruitment",
  dilemma: "Disparate impact on AAVE.",
  context_description: "Context.",
  task_type: "TEXT_CLASSIFICATION",
  domain_category: "recruitment",
  linguistic_artifacts: [],
  baseline_matrix: { TRANSPARENCY: 0.35, ACCOUNTABILITY: 0.4, FAIRNESS: 0.3 },
  decision_options: [
    {
      id: "opt-recruit-fairness-oversight",
      title: "Counterfactual Augmentation",
      description: "Oversight",
      strategy: "Alignment",
      dimension_modifiers: { FAIRNESS: 0.55 },
      rationale: "Mitigates bias",
    },
  ],
  regulatory_implications: { EU_AI_Act: "High-risk" },
  metadata: {},
};

describe("DOM Components (WorldMapDashboard & DecisionPane)", () => {
  beforeEach(() => {
    // Stub scrollTo in jsdom
    window.scrollTo = () => {};
    document.body.innerHTML = `
      <div id="map-root"></div>
      <div id="decision-root"></div>
    `;
    appStore.setState({
      language: "es",
      activeStep: "map",
      selectedMapTerritory: null,
      availableFrameworks: SAMPLE_FRAMEWORKS,
      referenceFrameworks: SAMPLE_REFERENCES,
      currentCase: SAMPLE_CASE,
      selectedCaseId: SAMPLE_CASE.id,
      selectedOptionId: SAMPLE_CASE.decision_options[0].id,
      userRationale: "",
      selectedFrameworks: ["EU_AI_ACT"],
      latestImpact: null,
      isLoading: false,
      errorMessage: null,
      lastFailedOperation: null,
    });
  });

  it("renders WorldMapDashboard with KPIs, territory filtering, and safe official https:// links", () => {
    new WorldMapDashboardComponent("map-root");
    const mapRoot = document.getElementById("map-root")!;

    expect(mapRoot.querySelector(".world-map-svg")).not.toBeNull();
    const docLinks = mapRoot.querySelectorAll<HTMLAnchorElement>(".btn-doc-link");
    expect(docLinks.length).toBe(2);
    docLinks.forEach((link) => {
      expect(link.href.startsWith("https://")).toBe(true);
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
      expect(link.getAttribute("target")).toBe("_blank");
    });

    // Clicking Spain territory filters displayed cards to Spain's laws
    const spainGroup = mapRoot.querySelector<SVGGElement>('[data-territory="ES"]')!;
    spainGroup.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(appStore.getState().selectedMapTerritory).toBe("ES");
    expect(mapRoot.querySelectorAll(".world-law-card").length).toBe(2);
  });

  it("preserves the exact textarea DOM node when typing userRationale in DecisionPane", () => {
    actions.setActiveStep(2);
    new DecisionPaneComponent("decision-root");
    const decisionRoot = document.getElementById("decision-root")!;

    const textareaBefore = decisionRoot.querySelector<HTMLTextAreaElement>("#input-user-rationale")!;
    const submitBtn = decisionRoot.querySelector<HTMLButtonElement>("#btn-execute-eval")!;
    expect(submitBtn.disabled).toBe(true);

    textareaBefore.value = "Justificación ética suficientemente detallada.";
    textareaBefore.dispatchEvent(new Event("input", { bubbles: true }));

    const textareaAfter = decisionRoot.querySelector<HTMLTextAreaElement>("#input-user-rationale")!;
    expect(textareaAfter).toBe(textareaBefore);
    expect(submitBtn.disabled).toBe(false);
  });
});
