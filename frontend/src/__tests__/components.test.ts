import { beforeEach, describe, expect, it } from "vitest";
import { HeaderComponent } from "../components/header.ts";
import { SplitPaneComponent } from "../components/split_pane.ts";
import { getTranslation } from "../i18n/translations.ts";
import { actions, appStore } from "../state/store.ts";
import {
  CaseStudy,
  CaseStudySummary,
  FrameworkInfo,
  Language,
  ReferenceFrameworkInfo,
} from "../types/index.ts";

const SAMPLE_FRAMEWORKS: FrameworkInfo[] = [
  {
    id: "EU_AI_ACT",
    name: "EU Artificial Intelligence Act (Regulation EU 2024/1689)",
    jurisdiction: "European Union",
    region: "EUROPE",
    binding_level: "LEGALLY_BINDING",
    focus_areas: ["Prohibited AI practices", "High-risk computational linguistics (Annex III)"],
    document_url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
  },
  {
    id: "SINGAPORE_AI_GOVERNANCE",
    name: "Singapore Model AI Governance Framework",
    jurisdiction: "Singapore",
    region: "ASIA_PACIFIC",
    binding_level: "VOLUNTARY_STANDARD",
    focus_areas: ["Internal governance", "Stakeholder communication"],
    document_url: "https://www.pdpc.gov.sg/help-and-resources/2020/01/model-ai-governance-framework",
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
  {
    id: "REF_CANADA_GENAI_CODE",
    name: "Canada Voluntary Code of Conduct on Generative AI",
    jurisdiction: "Canada",
    region: "AMERICAS",
    binding_level: "VOLUNTARY_STANDARD",
    year: "2023",
    summary: "Voluntary commitments.",
    official_reference: "ISED Canada",
    document_url: "https://ised-isde.canada.ca/site/ised/en/voluntary-code-conduct-responsible-development-and-management-advanced-generative-ai-systems",
  },
];

const SAMPLE_CASE_SUMMARIES: CaseStudySummary[] = [
  {
    id: "cs-recruitment-llm-001",
    title: "LLM Demographic Bias",
    nlp_domain: "Recruitment",
    domain_category: "recruitment",
    task_type: "TEXT_CLASSIFICATION",
    dilemma: "Disparate impact on AAVE.",
    available_options_count: 3,
  },
  {
    id: "cs-forensic-stylometry-002",
    title: "Forensic Stylometry",
    nlp_domain: "Forensic Linguistics",
    domain_category: "law_enforcement",
    task_type: "TEXT_CLASSIFICATION",
    dilemma: "Misattribution of dialects.",
    available_options_count: 3,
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
      id: "opt-recruit-status-quo",
      title: "Maintain Status Quo",
      description: "Keep current model",
      strategy: "Speed",
      dimension_modifiers: { FAIRNESS: -0.2 },
      rationale: "Fast",
    },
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

describe("End-to-end interactive clicks & 4-language DOM translations", () => {
  beforeEach(() => {
    window.scrollTo = () => {};
    document.body.innerHTML = `
      <a class="skip-link" href="#main-content">Skip</a>
      <div id="header-root"></div>
      <div id="workspace-root"></div>
    `;
    appStore.setState({
      language: "en",
      activeStep: "map",
      selectedMapTerritory: null,
      regionFilter: "ALL",
      referenceRegionFilter: "ALL",
      cases: SAMPLE_CASE_SUMMARIES,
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
    new HeaderComponent("header-root");
    new SplitPaneComponent("workspace-root");
  });

  it("switches all 4 languages (EN / ES / FR / DE) via header clicks and translates map, focus areas, and cases", () => {
    const expectedFocusSnippets: Record<Language, string> = {
      en: "Prohibited AI practices",
      es: "Prácticas de IA prohibidas",
      fr: "Pratiques d’IA interdites",
      de: "Verbotene KI-Praktiken",
    };

    for (const lang of ["es", "fr", "de", "en"] as Language[]) {
      const btn = document.querySelector<HTMLButtonElement>(`.btn-lang-option[data-lang="${lang}"]`)!;
      expect(btn).not.toBeNull();
      btn.click();

      expect(appStore.getState().language).toBe(lang);
      expect(document.documentElement.lang).toBe(lang);
      expect(document.querySelector(".world-dashboard .view-title")?.textContent).toBe(
        getTranslation("mapDashboardTitle", lang),
      );
      expect(document.getElementById("world-map-pane-root")?.textContent).toContain(expectedFocusSnippets[lang]);
    }
  });

  it("handles all World Map clicks (Natural Earth territories, clear selection, INTL strip, simulate framework, start simulator)", () => {
    const mapRoot = document.getElementById("world-map-pane-root")!;
    expect(mapRoot.querySelector(".world-map-svg")).not.toBeNull();
    expect(mapRoot.querySelectorAll(".world-backdrop-path").length).toBeGreaterThan(150);

    // Click Spain territory -> filters cards to Spain + EU
    mapRoot.querySelector<SVGGElement>('[data-territory="ES"]')!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(appStore.getState().selectedMapTerritory).toBe("ES");
    expect(mapRoot.querySelectorAll(".world-law-card").length).toBe(2);

    // Click Clear Selection -> restores all 4 sample entries
    mapRoot.querySelector<HTMLButtonElement>("#btn-clear-territory")!.click();
    expect(appStore.getState().selectedMapTerritory).toBeNull();
    expect(mapRoot.querySelectorAll(".world-law-card").length).toBe(4);

    // Click Singapore pin -> filters to Singapore
    mapRoot.querySelector<SVGGElement>('[data-territory="SG"]')!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(appStore.getState().selectedMapTerritory).toBe("SG");
    expect(mapRoot.querySelectorAll(".world-law-card").length).toBe(1);

    // Click "Simulate with this framework" -> adds SINGAPORE_AI_GOVERNANCE and jumps to Step 2
    mapRoot.querySelector<HTMLButtonElement>(".btn-sim-fw")!.click();
    expect(appStore.getState().activeStep).toBe(2);
    expect(appStore.getState().selectedFrameworks).toContain("SINGAPORE_AI_GOVERNANCE");

    // Return to map via stepper and click Start Simulator -> Step 1
    document.querySelector<HTMLButtonElement>('.step-pill[data-step="map"]')!.click();
    expect(appStore.getState().activeStep).toBe("map");
    mapRoot.querySelector<HTMLButtonElement>("#btn-start-simulator")!.click();
    expect(appStore.getState().activeStep).toBe(1);
  });

  it("handles all Step 1, Step 2, Step 3, and Reference Legislation clicks and preserves textarea focus", () => {
    // Step 1 -> click Next to Decision
    actions.setActiveStep(1);
    document.querySelector<HTMLButtonElement>("#btn-next-to-decision")!.click();
    expect(appStore.getState().activeStep).toBe(2);

    const decisionRoot = document.getElementById("right-decision-pane-root")!;

    // Select second decision option radio
    const radio = decisionRoot.querySelector<HTMLInputElement>("#radio-opt-recruit-fairness-oversight")!;
    radio.checked = true;
    radio.dispatchEvent(new Event("change", { bubbles: true }));
    expect(appStore.getState().selectedOptionId).toBe("opt-recruit-fairness-oversight");

    // Region filter pills & quick actions
    decisionRoot.querySelector<HTMLButtonElement>('[data-region-filter="ASIA_PACIFIC"]')!.click();
    expect(appStore.getState().regionFilter).toBe("ASIA_PACIFIC");
    expect(decisionRoot.querySelectorAll(".framework-card").length).toBe(1);

    decisionRoot.querySelector<HTMLButtonElement>("#btn-select-all-fw")!.click();
    expect(appStore.getState().selectedFrameworks.length).toBe(2);

    decisionRoot.querySelector<HTMLButtonElement>("#btn-select-binding-fw")!.click();
    expect(appStore.getState().selectedFrameworks).toEqual(["EU_AI_ACT"]);

    // Rationale typing preserves exact DOM textarea node and enables submit
    const textareaBefore = decisionRoot.querySelector<HTMLTextAreaElement>("#input-user-rationale")!;
    const submitBtn = decisionRoot.querySelector<HTMLButtonElement>("#btn-execute-eval")!;
    expect(submitBtn.disabled).toBe(true);

    textareaBefore.value = "Detailed formal ethical justification for evaluation.";
    textareaBefore.dispatchEvent(new Event("input", { bubbles: true }));
    expect(decisionRoot.querySelector<HTMLTextAreaElement>("#input-user-rationale")).toBe(textareaBefore);
    expect(submitBtn.disabled).toBe(false);

    // Step 3 empty state -> click Adjust Decision returns to Step 2
    document.querySelector<HTMLButtonElement>('.step-pill[data-step="3"]')!.click();
    expect(appStore.getState().activeStep).toBe(3);
    decisionRoot.querySelector<HTMLButtonElement>("#btn-adjust-decision")!.click();
    expect(appStore.getState().activeStep).toBe(2);

    // Reference Legislation tab + region filter click
    document.querySelector<HTMLButtonElement>('.step-pill[data-step="reference"]')!.click();
    expect(appStore.getState().activeStep).toBe("reference");
    decisionRoot.querySelector<HTMLButtonElement>('[data-ref-filter="AMERICAS"]')!.click();
    expect(appStore.getState().referenceRegionFilter).toBe("AMERICAS");
    expect(decisionRoot.querySelectorAll(".reference-card").length).toBe(1);

    // Verify official https:// links on reference view
    const docLink = decisionRoot.querySelector<HTMLAnchorElement>(".btn-doc-link")!;
    expect(docLink.href.startsWith("https://")).toBe(true);
    expect(docLink.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
