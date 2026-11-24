/** EN: Guided workspace shell orchestrating Case Selector, 3-Step Progress Stepper, and active step views. | ES: Contenedor guiado que orquesta el Selector de Casos, la Barra de Progreso en 3 Pasos y las vistas activas. */

import { localizeCaseSummary } from "../i18n/content_es.ts";
import { getTranslation } from "../i18n/translations.ts";
import { actions, appStore } from "../state/store.ts";
import { ActiveStep, CaseStudySummary, Language } from "../types/index.ts";
import { escapeHtml } from "../utils/escape_html.ts";
import { CasePaneComponent } from "./case_pane.ts";
import { DecisionPaneComponent } from "./decision_pane.ts";
import { WorldMapDashboardComponent } from "./world_map_dashboard.ts";

export class SplitPaneComponent {
  private container: HTMLElement;
  private navRoot!: HTMLElement;
  private mapRoot!: HTMLElement;
  private step1Root!: HTMLElement;
  private step23Root!: HTMLElement;
  private pendingTabFocusId: string | null = null;

  constructor(containerId: string) {
    const el = document.getElementById(containerId);
    if (!el) {
      throw new Error(`Element with ID '${containerId}' was not found.`);
    }
    this.container = el;
    this.init();
  }

  private init(): void {
    this.container.innerHTML = `
      <div class="workspace-shell">
        <div id="workspace-nav-root"></div>
        <div id="world-map-pane-root" class="step-panel"></div>
        <div id="left-case-pane-root" class="step-panel"></div>
        <div id="right-decision-pane-root" class="step-panel"></div>
      </div>
    `;

    this.navRoot = document.getElementById("workspace-nav-root") as HTMLElement;
    this.mapRoot = document.getElementById("world-map-pane-root") as HTMLElement;
    this.step1Root = document.getElementById("left-case-pane-root") as HTMLElement;
    this.step23Root = document.getElementById("right-decision-pane-root") as HTMLElement;

    new WorldMapDashboardComponent("world-map-pane-root");
    new CasePaneComponent("left-case-pane-root");
    new DecisionPaneComponent("right-decision-pane-root");

    appStore.subscribeSelector(
      (state) => ({
        cases: state.cases,
        selectedCaseId: state.selectedCaseId,
        activeStep: state.activeStep,
        hasImpact: Boolean(state.latestImpact),
        referenceCount: state.referenceFrameworks.length,
        isLoading: state.isLoading,
        language: state.language,
      }),
      (slice) => {
        this.renderNavigation(
          slice.cases,
          slice.selectedCaseId,
          slice.activeStep,
          slice.hasImpact,
          slice.referenceCount,
          slice.isLoading,
          slice.language,
        );
        this.toggleStepVisibility(slice.activeStep);
      },
    );
  }

  private toggleStepVisibility(activeStep: ActiveStep): void {
    this.mapRoot.hidden = activeStep !== "map";
    this.step1Root.hidden = activeStep !== 1;
    this.step23Root.hidden = activeStep === "map" || activeStep === 1;
  }

  private renderNavigation(
    cases: CaseStudySummary[],
    selectedId: string | null,
    activeStep: ActiveStep,
    hasImpact: boolean,
    referenceCount: number,
    isLoading: boolean,
    lang: Language,
  ): void {
    const activeTabId = cases.some((c) => c.id === selectedId) ? selectedId : (cases[0]?.id ?? null);
    const wasTabFocused = Boolean(
      this.navRoot.querySelector(".case-tabs-nav")?.contains(document.activeElement),
    );

    const showCaseSwitcher = activeStep === 1 || activeStep === 2 || activeStep === 3;
    const caseTabsHtml =
      showCaseSwitcher && cases.length > 0
        ? `
      <div class="case-switcher-bar">
        <span class="case-switcher-label">${getTranslation("selectCasePrompt", lang)}</span>
        <div class="case-tabs-nav" role="tablist" aria-label="${escapeHtml(getTranslation("selectCasePrompt", lang))}">
          ${cases
            .map((rawCase, idx) => {
              const c = localizeCaseSummary(rawCase, lang);
              const isSelected = c.id === activeTabId;
              const shortTitle = c.title.split(":")[0] || c.title;
              return `
                <button
                  type="button"
                  id="case-tab-${escapeHtml(c.id)}"
                  class="case-tab-btn"
                  data-id="${escapeHtml(c.id)}"
                  role="tab"
                  aria-selected="${isSelected ? "true" : "false"}"
                  aria-controls="case-tabpanel"
                  aria-disabled="${isLoading ? "true" : "false"}"
                  tabindex="${isSelected ? "0" : "-1"}"
                >
                  <span class="case-tab-index tabular-num">0${idx + 1}</span>
                  <span class="case-tab-label">${escapeHtml(shortTitle)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>`
        : "";

    this.navRoot.innerHTML = `
      <div class="workspace-controls">
        <nav class="stepper-nav" aria-label="Dashboard Navigation">
          <div class="stepper-group">
            <button
              type="button"
              class="step-pill ${activeStep === "map" ? "active" : ""}"
              data-step="map"
              aria-current="${activeStep === "map" ? "page" : "false"}"
            >
              ${getTranslation("stepMapLabel", lang)}
            </button>
            <span class="stepper-sep" aria-hidden="true">|</span>
            <button
              type="button"
              class="step-pill ${activeStep === 1 ? "active" : ""}"
              data-step="1"
              aria-current="${activeStep === 1 ? "step" : "false"}"
            >
              ${getTranslation("step1Label", lang)}
            </button>
            <span class="stepper-sep" aria-hidden="true">/</span>
            <button
              type="button"
              class="step-pill ${activeStep === 2 ? "active" : ""}"
              data-step="2"
              aria-current="${activeStep === 2 ? "step" : "false"}"
            >
              ${getTranslation("step2Label", lang)}
            </button>
            <span class="stepper-sep" aria-hidden="true">/</span>
            <button
              type="button"
              class="step-pill ${activeStep === 3 ? "active" : ""} ${hasImpact ? "completed" : ""}"
              data-step="3"
              aria-current="${activeStep === 3 ? "step" : "false"}"
            >
              ${getTranslation("step3Label", lang)}
            </button>
          </div>
          ${
            referenceCount > 0
              ? `
            <button
              type="button"
              class="step-pill step-pill-reference ${activeStep === "reference" ? "active" : ""}"
              data-step="reference"
              aria-current="${activeStep === "reference" ? "page" : "false"}"
            >
              ${getTranslation("stepReferenceLabel", lang)}
              <span class="pill-count tabular-num">${referenceCount}</span>
            </button>`
              : ""
          }
        </nav>
        ${caseTabsHtml}
      </div>
    `;

    // EN: Bind case tab click & keyboard navigation | ES: Vincular clic y teclado de pestanas de casos
    const tabButtons = Array.from(this.navRoot.querySelectorAll<HTMLButtonElement>(".case-tab-btn"));
    const activateTab = async (tabBtn: HTMLButtonElement, preserveFocus: boolean): Promise<void> => {
      if (appStore.getState().isLoading) return;
      const id = tabBtn.getAttribute("data-id");
      if (id && id !== selectedId) {
        this.pendingTabFocusId = preserveFocus ? id : null;
        await actions.loadCaseStudy(id);
      }
    };

    tabButtons.forEach((btn, index) => {
      btn.addEventListener("click", async () => {
        await activateTab(btn, false);
      });
      btn.addEventListener("keydown", async (event: KeyboardEvent) => {
        if (tabButtons.length === 0) return;
        let targetIndex: number | null = null;
        if (event.key === "ArrowRight") targetIndex = (index + 1) % tabButtons.length;
        else if (event.key === "ArrowLeft") targetIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        else if (event.key === "Home") targetIndex = 0;
        else if (event.key === "End") targetIndex = tabButtons.length - 1;

        if (targetIndex !== null) {
          event.preventDefault();
          const targetTab = tabButtons[targetIndex];
          targetTab.focus();
          await activateTab(targetTab, true);
        }
      });
    });

    if (this.pendingTabFocusId || wasTabFocused) {
      const targetId = this.pendingTabFocusId ?? activeTabId;
      this.pendingTabFocusId = null;
      const targetTab = tabButtons.find((btn) => btn.getAttribute("data-id") === targetId);
      targetTab?.focus();
    }

    // EN: Bind stepper buttons | ES: Vincular botones de pasos
    this.navRoot.querySelectorAll<HTMLButtonElement>(".step-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = btn.getAttribute("data-step");
        if (raw === "map") actions.setActiveStep("map");
        else if (raw === "1") actions.setActiveStep(1);
        else if (raw === "2") actions.setActiveStep(2);
        else if (raw === "3") actions.setActiveStep(3);
        else if (raw === "reference") actions.setActiveStep("reference");
      });
    });
  }
}
