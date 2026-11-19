/** EN: Step 1 view component rendering the linguistic case study, empirical corpus artifacts, baseline matrix, and regulatory implications. | ES: Componente de vista del Paso 1 que renderiza el caso de estudio linguistico, artefactos del corpus, matriz base e implicaciones regulatorias. */

import { localizeCaseStudy } from "../i18n/content_es.ts";
import { getTranslation } from "../i18n/translations.ts";
import { actions, appStore } from "../state/store.ts";
import { CaseStudy, CaseStudySummary, Language } from "../types/index.ts";
import { escapeHtml } from "../utils/escape_html.ts";

export class CasePaneComponent {
  private container: HTMLElement;

  constructor(containerId: string) {
    const el = document.getElementById(containerId);
    if (!el) {
      throw new Error(`Element with ID '${containerId}' was not found.`);
    }
    this.container = el;
    this.init();
  }

  private init(): void {
    appStore.subscribeSelector(
      (state) => ({
        cases: state.cases,
        currentCase: state.currentCase,
        selectedCaseId: state.selectedCaseId,
        errorMessage: state.errorMessage,
        language: state.language,
        isLoading: state.isLoading,
      }),
      (slice, prevSlice) => {
        if (
          prevSlice &&
          prevSlice.cases === slice.cases &&
          prevSlice.currentCase === slice.currentCase &&
          prevSlice.selectedCaseId === slice.selectedCaseId &&
          prevSlice.errorMessage === slice.errorMessage &&
          prevSlice.language === slice.language &&
          prevSlice.isLoading !== slice.isLoading
        ) {
          this.updateLoadingState(slice.isLoading);
          return;
        }
        this.render(
          slice.cases,
          slice.currentCase,
          slice.selectedCaseId,
          slice.errorMessage,
          slice.language,
          slice.isLoading,
        );
      },
    );
  }

  private updateLoadingState(isLoading: boolean): void {
    const pane = this.container.querySelector<HTMLElement>(".surface-card");
    if (pane) {
      pane.setAttribute("aria-busy", isLoading ? "true" : "false");
      pane.classList.toggle("is-loading", isLoading);
    }
  }

  private render(
    cases: CaseStudySummary[],
    currentCase: CaseStudy | null,
    selectedId: string | null,
    errorMessage: string | null,
    lang: Language,
    isLoading = false,
  ): void {
    const errorHtml = errorMessage
      ? `
      <div class="alert-error" role="alert" aria-live="assertive">
        <span><strong>${getTranslation("errorTitle", lang)}:</strong> ${escapeHtml(errorMessage)}</span>
        <button type="button" id="btn-retry-step1" class="btn-secondary" ${isLoading ? "disabled" : ""}>${getTranslation("retryButtonText", lang)}</button>
      </div>`
      : "";

    if (cases.length === 0 || !currentCase) {
      const emptyMsg = cases.length === 0
        ? getTranslation("loadingCasesText", lang)
        : getTranslation("loadingCaseSpecText", lang);
      this.container.innerHTML = `
        <section
          id="case-tabpanel"
          class="surface-card ${isLoading ? "is-loading" : ""}"
          role="tabpanel"
          aria-busy="${isLoading ? "true" : "false"}"
        >
          ${errorHtml}
          <div class="empty-state">
            <p class="empty-state-title">${getTranslation("emptyStateTitle", lang)}</p>
            <p class="empty-state-text">${emptyMsg}</p>
          </div>
        </section>
      `;
      this.bindRetryButton();
      return;
    }

    const localizedCase = localizeCaseStudy(currentCase, lang);
    const transparency = localizedCase.baseline_matrix.TRANSPARENCY ?? 0.5;
    const accountability = localizedCase.baseline_matrix.ACCOUNTABILITY ?? 0.5;
    const fairness = localizedCase.baseline_matrix.FAIRNESS ?? 0.5;

    this.container.innerHTML = `
      <section
        id="case-tabpanel"
        class="surface-card ${isLoading ? "is-loading" : ""}"
        role="tabpanel"
        aria-labelledby="case-tab-${escapeHtml(selectedId ?? localizedCase.id)}"
        aria-busy="${isLoading ? "true" : "false"}"
      >
        ${errorHtml}

        <!-- EN: Editorial Case Header | ES: Cabecera Editorial del Caso -->
        <header class="case-hero">
          <div class="case-meta-row">
            <span class="meta-chip meta-chip-accent">${escapeHtml(localizedCase.domain_category.replace(/_/g, " "))}</span>
            <span class="meta-chip">${escapeHtml(localizedCase.nlp_domain)}</span>
            <span class="meta-chip">${escapeHtml(localizedCase.task_type)}</span>
          </div>
          <h2 class="case-headline">${escapeHtml(localizedCase.title)}</h2>
          <p class="context-body">${escapeHtml(localizedCase.context_description)}</p>
        </header>

        <!-- EN: Ethical Dilemma Callout | ES: Cuadro Destacado de Dilema Etico -->
        <div class="dilemma-callout" role="alert">
          <span class="callout-kicker">${getTranslation("dilemmaHeading", lang)}</span>
          <p>${escapeHtml(localizedCase.dilemma)}</p>
        </div>

        <!-- EN: Baseline Ethical Matrix with Progress Bars | ES: Matriz Etica Base con Barras de Progreso -->
        <div class="section-block">
          <div class="section-header-row">
            <h3 class="section-heading">${getTranslation("baselineMatrixHeading", lang)}</h3>
            <p class="section-subtitle">${getTranslation("baselineMatrixDesc", lang)}</p>
          </div>
          <div class="matrix-grid">
            ${this.renderBaselineCard(getTranslation("dimensionTransparency", lang), transparency)}
            ${this.renderBaselineCard(getTranslation("dimensionAccountability", lang), accountability)}
            ${this.renderBaselineCard(getTranslation("dimensionFairness", lang), fairness)}
          </div>
        </div>

        <!-- EN: Linguistic Artifacts Corpus Table | ES: Tabla de Artefactos del Corpus Linguistico -->
        <div class="section-block">
          <div class="section-header-row">
            <h3 class="section-heading">${getTranslation("artifactsHeading", lang)}</h3>
            <p class="section-subtitle">${getTranslation("artifactsDesc", lang)}</p>
          </div>
          <div class="table-wrapper">
            <table class="data-table" aria-label="${escapeHtml(getTranslation("artifactsHeading", lang))}">
              <thead>
                <tr>
                  <th scope="col">${getTranslation("colSampleText", lang)}</th>
                  <th scope="col">${getTranslation("colVariety", lang)}</th>
                  <th scope="col">${getTranslation("colExpected", lang)}</th>
                  <th scope="col">${getTranslation("colObserved", lang)}</th>
                  <th scope="col">${getTranslation("colConfidence", lang)}</th>
                </tr>
              </thead>
              <tbody>
                ${currentCase.linguistic_artifacts
                  .map((a) => {
                    const isMatch = a.observed_output === a.expected_output;
                    const pct = Math.round(a.confidence_score * 100);
                    return `
                  <tr class="${isMatch ? "" : "disparity-row"}">
                    <td class="sample-text">"${escapeHtml(a.text_sample)}"</td>
                    <td><span class="meta-chip">${escapeHtml(a.dialect_or_variety)}</span></td>
                    <td class="mono-cell">${escapeHtml(a.expected_output)}</td>
                    <td>
                      <span class="status-badge ${isMatch ? "match" : "mismatch"}">
                        ${escapeHtml(a.observed_output)}
                      </span>
                    </td>
                    <td class="tabular-num">
                      <div class="confidence-cell">
                        <span>${(a.confidence_score * 100).toFixed(1)}%</span>
                        <div class="mini-bar" aria-hidden="true">
                          <div class="mini-bar-fill ${isMatch ? "bar-good" : "bar-warn"}" style="width: ${pct}%"></div>
                        </div>
                      </div>
                    </td>
                  </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- EN: Regulatory Implications | ES: Implicaciones Regulatorias -->
        <div class="section-block">
          <h3 class="section-heading">${getTranslation("regulatoryHeading", lang)}</h3>
          <div class="regulatory-grid">
            ${Object.entries(localizedCase.regulatory_implications)
              .map(
                ([framework, text]) => `
              <div class="reg-card">
                <strong class="reg-card-title">${escapeHtml(framework.replace(/_/g, " "))}</strong>
                <p class="reg-card-body">${escapeHtml(text)}</p>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>

        <!-- EN: Step Navigation Footer | ES: Pie de Navegacion de Paso -->
        <footer class="step-footer step-footer-end">
          <button type="button" id="btn-next-to-decision" class="btn-primary">
            ${getTranslation("nextToDecisionBtn", lang)}
          </button>
        </footer>
      </section>
    `;

    this.bindRetryButton();
    const nextBtn = this.container.querySelector<HTMLButtonElement>("#btn-next-to-decision");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        actions.setActiveStep(2);
      });
    }
  }

  private renderBaselineCard(label: string, score: number): string {
    const pct = Math.max(0, Math.min(100, Math.round(score * 100)));
    const barClass = score >= 0.7 ? "bar-good" : score >= 0.4 ? "bar-warn" : "bar-low";
    return `
      <div class="matrix-card">
        <div class="matrix-card-top">
          <span class="matrix-dim-name">${escapeHtml(label)}</span>
          <span class="matrix-score-val tabular-num">${score.toFixed(2)}</span>
        </div>
        <div class="score-bar" aria-hidden="true">
          <div class="score-bar-fill ${barClass}" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }

  private bindRetryButton(): void {
    const retryBtn = this.container.querySelector<HTMLButtonElement>("#btn-retry-step1");
    if (retryBtn) {
      retryBtn.addEventListener("click", async () => {
        await actions.retryLastOperation();
      });
    }
  }
}
