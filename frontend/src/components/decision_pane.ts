/** EN: Right split pane component rendering interactive decision tree, rationale input, per-framework statutory audit breakdown, and global reference legislation. | ES: Componente del panel derecho que renderiza el arbol de decision interactivo, entrada de justificacion, auditoria individual por marco regulatorio y legislacion global de consulta. */

import { getTranslation, Translations } from "../i18n/translations.ts";
import { actions, appStore } from "../state/store.ts";
import {
  AlignmentStatus,
  BindingLevel,
  CaseStudy,
  DecisionImpactResponse,
  FrameworkAssessment,
  FrameworkInfo,
  FrameworkRegion,
  Language,
  ReferenceFrameworkInfo,
} from "../types/index.ts";
import { escapeHtml } from "../utils/escape_html.ts";

// EN: Display order and label keys for regions and binding levels | ES: Orden de visualizacion y claves de etiqueta para regiones y niveles de vinculacion
const REGION_ORDER: FrameworkRegion[] = ["EUROPE", "AMERICAS", "ASIA_PACIFIC", "AFRICA", "INTERNATIONAL"];
const REGION_LABEL: Record<FrameworkRegion, keyof Translations> = {
  EUROPE: "regionEurope",
  AMERICAS: "regionAmericas",
  ASIA_PACIFIC: "regionAsiaPacific",
  AFRICA: "regionAfrica",
  INTERNATIONAL: "regionInternational",
};
const BINDING_LABEL: Record<BindingLevel, keyof Translations> = {
  LEGALLY_BINDING: "bindingLegallyBinding",
  VOLUNTARY_STANDARD: "bindingVoluntaryStandard",
  PROPOSED_LEGISLATION: "bindingProposedLegislation",
};

interface DecisionPaneSlice {
  currentCase: CaseStudy | null;
  selectedOptionId: string | null;
  userRationale: string;
  selectedFrameworks: string[];
  availableFrameworks: FrameworkInfo[];
  referenceFrameworks: ReferenceFrameworkInfo[];
  latestImpact: DecisionImpactResponse | null;
  isLoading: boolean;
  errorMessage: string | null;
  language: Language;
}

export class DecisionPaneComponent {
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
    appStore.subscribeSelector<DecisionPaneSlice>(
      (state) => ({
        currentCase: state.currentCase,
        selectedOptionId: state.selectedOptionId,
        userRationale: state.userRationale,
        selectedFrameworks: state.selectedFrameworks,
        availableFrameworks: state.availableFrameworks,
        referenceFrameworks: state.referenceFrameworks,
        latestImpact: state.latestImpact,
        isLoading: state.isLoading,
        errorMessage: state.errorMessage,
        language: state.language,
      }),
      (slice, prevSlice) => {
        // EN: Surgical DOM update when only userRationale changes so textarea preserves focus and caret | ES: Actualizacion quirurgica del DOM cuando solo cambia userRationale para que el textarea conserve foco y cursor
        if (
          prevSlice &&
          prevSlice.currentCase === slice.currentCase &&
          prevSlice.selectedOptionId === slice.selectedOptionId &&
          prevSlice.selectedFrameworks === slice.selectedFrameworks &&
          prevSlice.availableFrameworks === slice.availableFrameworks &&
          prevSlice.referenceFrameworks === slice.referenceFrameworks &&
          prevSlice.latestImpact === slice.latestImpact &&
          prevSlice.isLoading === slice.isLoading &&
          prevSlice.errorMessage === slice.errorMessage &&
          prevSlice.language === slice.language &&
          prevSlice.userRationale !== slice.userRationale
        ) {
          this.updateRationaleDom(slice);
          return;
        }

        this.render(
          slice.currentCase,
          slice.selectedOptionId,
          slice.userRationale,
          slice.selectedFrameworks,
          slice.availableFrameworks,
          slice.referenceFrameworks,
          slice.latestImpact,
          slice.isLoading,
          slice.errorMessage,
          slice.language,
        );
      },
    );
  }

  private updateRationaleDom(slice: DecisionPaneSlice): void {
    const textarea = this.container.querySelector<HTMLTextAreaElement>("#input-user-rationale");
    if (textarea && textarea.value !== slice.userRationale) {
      textarea.value = slice.userRationale;
    }

    const charCounter = this.container.querySelector<HTMLElement>("#rationale-char-count");
    if (charCounter) {
      charCounter.textContent = `${slice.userRationale.trim().length} ${getTranslation("charsLabel", slice.language)}`;
    }

    const isRationaleValid = slice.userRationale.trim().length >= 10;
    const canSubmit = Boolean(slice.currentCase && slice.selectedOptionId && isRationaleValid && !slice.isLoading);
    const submitBtn = this.container.querySelector<HTMLButtonElement>("#btn-execute-eval");
    if (submitBtn) {
      submitBtn.disabled = !canSubmit;
    }
  }

  private render(
    currentCase: CaseStudy | null,
    selectedOptionId: string | null,
    rationale: string,
    frameworks: string[],
    availableFrameworks: FrameworkInfo[],
    referenceFrameworks: ReferenceFrameworkInfo[],
    impact: DecisionImpactResponse | null,
    isLoading: boolean,
    errorMessage: string | null,
    lang: Language,
  ): void {
    const isRationaleValid = rationale.trim().length >= 10;
    const canSubmit = Boolean(currentCase && selectedOptionId && isRationaleValid && !isLoading);

    this.container.innerHTML = `
      <div class="pane ${isLoading ? "is-loading" : ""}" role="region" aria-labelledby="right-pane-heading" aria-busy="${isLoading ? "true" : "false"}">
        <div class="pane-header">
          <h2 id="right-pane-heading" class="pane-title">${getTranslation("decisionTreeHeading", lang)}</h2>
          <p class="pane-subtitle">${getTranslation("decisionTreeDesc", lang)}</p>
        </div>

        <div class="pane-content">
          ${
            errorMessage
              ? `
            <div class="alert-error" role="alert" aria-live="assertive">
              <span><strong>${getTranslation("errorTitle", lang)}:</strong> ${escapeHtml(errorMessage)}</span>
              <button type="button" id="btn-dismiss-error" class="btn-lang-toggle" ${isLoading ? "disabled" : ""}>${getTranslation("retryButtonText", lang)}</button>
            </div>
          `
              : ""
          }

          ${
            !currentCase
              ? `
            <div class="empty-state">
              <p class="empty-state-title">${getTranslation("emptyStateTitle", lang)}</p>
              <p class="empty-state-text">${getTranslation("selectCaseForDecisionsText", lang)}</p>
            </div>
          `
              : `
            <!-- EN: Interactive Decision Tree | ES: Arbol de Decision Interactivo -->
            <fieldset class="section-block decision-fieldset">
              <legend class="section-label">${getTranslation("decisionTreeHeading", lang)}</legend>
              <div class="decision-tree-group" role="radiogroup" aria-label="${escapeHtml(getTranslation("decisionTreeHeading", lang))}">
                ${currentCase.decision_options
                  .map(
                    (opt) => `
                  <label 
                    class="decision-option-card ${opt.id === selectedOptionId ? "selected" : ""}" 
                    for="radio-${escapeHtml(opt.id)}"
                  >
                    <input 
                      type="radio" 
                      id="radio-${escapeHtml(opt.id)}" 
                      name="decision-option" 
                      class="decision-radio" 
                      value="${escapeHtml(opt.id)}"
                      ${opt.id === selectedOptionId ? "checked" : ""}
                    />
                    <div class="option-body">
                      <span class="option-strategy-chip">${escapeHtml(opt.strategy)}</span>
                      <strong class="option-title">${escapeHtml(opt.title)}</strong>
                      <p class="option-desc">${escapeHtml(opt.description)}</p>
                      
                      <div class="modifier-chips-row" aria-label="Estimated Impact Modifiers">
                        ${Object.entries(opt.dimension_modifiers)
                          .map(([dim, val]) => {
                            const sign = val > 0 ? "+" : "";
                            const cls = val > 0 ? "positive" : val < 0 ? "negative" : "neutral";
                            return `<span class="modifier-chip ${cls}">${escapeHtml(dim)}: ${sign}${val.toFixed(2)}</span>`;
                          })
                          .join("")}
                      </div>
                    </div>
                  </label>
                `
                  )
                  .join("")}
              </div>
            </fieldset>

            <!-- EN: Decision Rationale Form | ES: Formulario de Justificacion de la Decision -->
            <div class="section-block">
              <label for="input-user-rationale" class="section-label">${getTranslation("rationaleHeading", lang)}</label>
              <textarea 
                id="input-user-rationale" 
                class="rationale-input" 
                placeholder="${escapeHtml(getTranslation("rationalePlaceholder", lang))}"
                aria-describedby="rationale-hint"
              >${escapeHtml(rationale)}</textarea>
              <div id="rationale-hint" class="form-hint">
                <span>${getTranslation("rationaleMinCharsNote", lang)}</span>
                <span id="rationale-char-count" class="tabular-num">${rationale.trim().length} ${getTranslation("charsLabel", lang)}</span>
              </div>
            </div>

            <!-- EN: Target Frameworks Selector | ES: Selector de Marcos Objetivo -->
            <div class="section-block">
              <span class="section-label">${getTranslation("frameworksHeading", lang)}</span>
              ${this.renderFrameworkSelector(availableFrameworks, frameworks, lang)}
            </div>

            <!-- EN: Submit Evaluation Action | ES: Accion de Envio de Evaluacion -->
            <button 
              type="button" 
              id="btn-execute-eval" 
              class="btn-submit-eval" 
              ${!canSubmit ? "disabled" : ""}
              aria-busy="${isLoading ? "true" : "false"}"
            >
              ${isLoading ? getTranslation("evaluatingText", lang) : getTranslation("submitButtonText", lang)}
            </button>

            <!-- EN: Real-Time Results Dashboard | ES: Panel de Resultados en Tiempo Real -->
            <div class="results-container" aria-live="polite">
              <span class="section-label">${getTranslation("evaluationResultsHeading", lang)}</span>
              ${
                !impact
                  ? `
                <div class="empty-state">
                  <p class="empty-state-title">${getTranslation("emptyStateTitle", lang)}</p>
                  <p class="empty-state-text">${getTranslation("emptyStateDesc", lang)}</p>
                </div>
              `
                  : `
                <!-- EN: Multidimensional Matrix Impact Cards | ES: Tarjetas de Impacto de Matriz Multidimensional -->
                <div class="impact-matrix-display">
                  ${this.renderDimensionCard(
                    getTranslation("dimensionTransparency", lang),
                    impact.matrix.transparency.baseline_score,
                    impact.matrix.transparency.decision_score,
                    impact.matrix.transparency.delta,
                    lang,
                  )}
                  ${this.renderDimensionCard(
                    getTranslation("dimensionAccountability", lang),
                    impact.matrix.accountability.baseline_score,
                    impact.matrix.accountability.decision_score,
                    impact.matrix.accountability.delta,
                    lang,
                  )}
                  ${this.renderDimensionCard(
                    getTranslation("dimensionFairness", lang),
                    impact.matrix.fairness.baseline_score,
                    impact.matrix.fairness.decision_score,
                    impact.matrix.fairness.delta,
                    lang,
                  )}
                </div>

                <!-- EN: Overall Alignment Index | ES: Indice de Alineacion General -->
                <div class="matrix-card matrix-card-centered">
                  <span class="matrix-dim-name">${getTranslation("overallAlignmentHeading", lang)}</span>
                  <span class="matrix-score-val matrix-score-val-lg tabular-num">
                    ${impact.matrix.overall_alignment.toFixed(3)}
                  </span>
                </div>

                <!-- EN: Consolidated Statutory Risk Tier Banner | ES: Banner de Nivel Consolidado de Riesgo Estatutario -->
                <div class="verdict-banner ${this.resolveRiskClass(impact.overall_risk_tier)}">
                  <div class="verdict-text-group">
                    <span class="verdict-sub">${getTranslation("riskTierLabel", lang)}</span>
                    <strong class="verdict-main">${this.translateRisk(impact.overall_risk_tier, lang)}</strong>
                  </div>
                  <div class="verdict-text-group verdict-text-group-end">
                    <span class="verdict-sub">${getTranslation("complianceStatusLabel", lang)}</span>
                    <strong class="verdict-main">${this.translateCompliance(impact.overall_compliance, lang)}</strong>
                  </div>
                </div>

                <!-- EN: Per-Framework Statutory & Alignment Breakdown | ES: Desglose Estatutario y de Alineacion por Marco -->
                <div class="section-block">
                  <span class="section-label">${getTranslation("frameworkBreakdownHeading", lang)} (${impact.framework_assessments.length})</span>
                  <div class="framework-audit-list">
                    ${impact.framework_assessments
                      .map((fa) => this.renderFrameworkAssessmentCard(fa, availableFrameworks, lang))
                      .join("")}
                  </div>
                </div>

                <!-- EN: Qualitative Trade-Off Analysis | ES: Analisis Cualitativo de Compensaciones -->
                <div class="section-block">
                  <span class="section-label">${getTranslation("tradeOffHeading", lang)}</span>
                  <div class="tradeoff-box">
                    <p>${escapeHtml(impact.trade_off_analysis)}</p>
                  </div>
                </div>

                <!-- EN: Statutory Remediation Directives | ES: Directivas Estatutarias de Subsanacion -->
                <div class="section-block">
                  <span class="section-label">${getTranslation("recommendationsHeading", lang)}</span>
                  <ul class="recs-list">
                    ${impact.recommendations.map((rec) => `<li>${escapeHtml(rec)}</li>`).join("")}
                  </ul>
                </div>
              `
              }
            </div>
          `
          }

          ${
            referenceFrameworks.length > 0
              ? `
            <!-- EN: Global AI Legislation Reference Catalogue (Consultation Only) | ES: Catalogo Global de Legislacion de IA (Solo Consulta) -->
            <div class="section-block reference-legislation-section">
              <span class="section-label">${getTranslation("referenceLegislationHeading", lang)}</span>
              <details class="reference-legislation-details">
                <summary class="reference-legislation-summary">
                  <span>${getTranslation("referenceLegislationToggle", lang)}</span>
                  <span class="meta-chip tabular-num">${referenceFrameworks.length}</span>
                </summary>
                <div class="reference-legislation-body">
                  <p class="reference-legislation-desc">${getTranslation("referenceLegislationDesc", lang)}</p>
                  ${this.renderReferenceLegislation(referenceFrameworks, lang)}
                </div>
              </details>
            </div>
          `
              : ""
          }
        </div>
      </div>
    `;

    this.attachEventListeners();
  }

  private renderFrameworkAssessmentCard(
    fa: FrameworkAssessment,
    available: FrameworkInfo[],
    lang: Language,
  ): string {
    const info = available.find((f) => f.id === fa.framework);
    const displayName = info ? info.name : fa.framework.replace(/_/g, " ");
    const regionLabel = fa.region ? getTranslation(REGION_LABEL[fa.region], lang) : null;
    const bindingLabel = getTranslation(BINDING_LABEL[fa.binding_level], lang);
    const riskClass = this.resolveRiskClass(fa.risk_tier);

    const verdictText = fa.alignment_status
      ? `${getTranslation("alignmentStatusLabel", lang)}: ${this.translateAlignment(fa.alignment_status, lang)}`
      : this.translateCompliance(fa.compliance_status, lang);

    const metricsHtml =
      fa.metrics.length > 0
        ? `
      <div class="framework-audit-subblock">
        <span class="framework-audit-sublabel">${getTranslation("metricsLabel", lang)}</span>
        <div class="framework-metrics-grid">
          ${fa.metrics
            .map(
              (m) => `
            <div class="framework-metric-chip ${m.passed ? "metric-pass" : "metric-fail"}">
              <span class="framework-metric-name">${escapeHtml(m.name)}</span>
              <span class="framework-metric-val tabular-num">${m.score.toFixed(2)} / ${m.threshold.toFixed(2)}</span>
            </div>`,
            )
            .join("")}
        </div>
      </div>`
        : "";

    const findingsHtml =
      fa.findings.length > 0
        ? `
      <div class="framework-audit-subblock">
        <span class="framework-audit-sublabel">${getTranslation("findingsLabel", lang)} (${fa.findings.length})</span>
        <ul class="framework-findings-list">
          ${fa.findings
            .map(
              (f) => `
            <li class="framework-finding-item">
              <span class="status-badge ${f.severity === "CRITICAL" || f.severity === "HIGH" ? "mismatch" : "match"}">${escapeHtml(f.severity)}</span>
              <strong>${escapeHtml(f.category)}:</strong>
              <span>${escapeHtml(f.message)}</span>
            </li>`,
            )
            .join("")}
        </ul>
      </div>`
        : `<p class="framework-no-findings">${getTranslation("noFindingsText", lang)}</p>`;

    return `
      <details class="framework-audit-card ${riskClass}" ${fa.findings.length > 0 ? "open" : ""}>
        <summary class="framework-audit-summary">
          <div class="framework-audit-title-block">
            <strong class="framework-audit-name">${escapeHtml(displayName)}</strong>
            <div class="framework-audit-chips">
              ${regionLabel ? `<span class="meta-chip">${escapeHtml(regionLabel)}</span>` : ""}
              <span class="meta-chip binding-chip binding-${escapeHtml(fa.binding_level.toLowerCase())}">${escapeHtml(bindingLabel)}</span>
            </div>
          </div>
          <div class="framework-audit-verdict">
            <span class="meta-chip">${escapeHtml(this.translateRisk(fa.risk_tier, lang))}</span>
            <span class="status-badge ${fa.compliance_status === "COMPLIANT" ? "match" : "mismatch"}">${escapeHtml(verdictText)}</span>
          </div>
        </summary>
        <div class="framework-audit-body">
          ${metricsHtml}
          ${findingsHtml}
        </div>
      </details>
    `;
  }

  private renderFrameworkSelector(available: FrameworkInfo[], selected: string[], lang: Language): string {
    // EN: Group catalogue entries by region in a fixed order | ES: Agrupar entradas del catalogo por region en orden fijo
    return REGION_ORDER.map((region) => {
      const group = available.filter((f) => f.region === region);
      if (group.length === 0) return "";
      const items = group
        .map(
          (f) => `
          <label class="reg-item framework-option" for="cb-framework-${escapeHtml(f.id)}">
            <input type="checkbox" id="cb-framework-${escapeHtml(f.id)}" class="cb-framework" value="${escapeHtml(f.id)}" ${selected.includes(f.id) ? "checked" : ""} />
            <div class="framework-option-body">
              <div class="framework-option-title-row">
                <strong>${escapeHtml(f.name)}</strong>
                <span class="meta-chip binding-chip binding-${escapeHtml(f.binding_level.toLowerCase())}">${getTranslation(BINDING_LABEL[f.binding_level], lang)}</span>
              </div>
              <span class="framework-option-desc">${escapeHtml(f.jurisdiction)} &middot; ${f.focus_areas.map((area) => escapeHtml(area)).join(" &middot; ")}</span>
            </div>
          </label>`,
        )
        .join("");
      return `
        <fieldset class="framework-region-group">
          <legend class="framework-region-legend">${getTranslation(REGION_LABEL[region], lang)}</legend>
          <div class="regulatory-list">${items}</div>
        </fieldset>`;
    }).join("");
  }

  private renderReferenceLegislation(reference: ReferenceFrameworkInfo[], lang: Language): string {
    // EN: Group consultation-only global legislation by region | ES: Agrupar legislacion global de consulta por region
    return REGION_ORDER.map((region) => {
      const group = reference.filter((item) => item.region === region);
      if (group.length === 0) return "";
      const items = group
        .map(
          (item) => `
          <article class="reg-item reference-item">
            <div class="framework-option-title-row">
              <strong>${escapeHtml(item.name)}</strong>
              <span class="meta-chip binding-chip binding-${escapeHtml(item.binding_level.toLowerCase())}">${getTranslation(BINDING_LABEL[item.binding_level], lang)}</span>
            </div>
            <span class="framework-option-desc">${escapeHtml(item.jurisdiction)} &middot; ${escapeHtml(item.year)}</span>
            <p class="reference-item-summary">${escapeHtml(item.summary)}</p>
            <span class="reference-item-source">${getTranslation("officialReferenceLabel", lang)}: ${escapeHtml(item.official_reference)}</span>
          </article>`,
        )
        .join("");
      return `
        <section class="framework-region-group">
          <h3 class="framework-region-legend">${getTranslation(REGION_LABEL[region], lang)}</h3>
          <div class="regulatory-list">${items}</div>
        </section>`;
    }).join("");
  }

  private renderDimensionCard(name: string, baseline: number, current: number, delta: number, lang: Language): string {
    const sign = delta > 0 ? "+" : "";
    const deltaClass = delta > 0 ? "positive" : delta < 0 ? "negative" : "neutral";

    return `
      <div class="impact-card">
        <div class="impact-card-top">
          <span class="impact-dim">${escapeHtml(name)}</span>
          <span class="delta-pill ${deltaClass}">${sign}${delta.toFixed(2)}</span>
        </div>
        <div class="impact-score-row">
          <span class="impact-score-current tabular-num">${current.toFixed(2)}</span>
          <span class="impact-score-prev tabular-num">${getTranslation("wasLabel", lang)} ${baseline.toFixed(2)}</span>
        </div>
      </div>
    `;
  }

  private resolveRiskClass(tier: string): string {
    if (tier === "UNACCEPTABLE_RISK") return "unacceptable";
    if (tier === "HIGH_RISK") return "high-risk";
    return "compliant";
  }

  private translateRisk(tier: string, lang: Language): string {
    if (tier === "UNACCEPTABLE_RISK") return getTranslation("statusUnacceptableRisk", lang);
    if (tier === "HIGH_RISK") return getTranslation("statusHighRisk", lang);
    if (tier === "SPECIFIC_TRANSPARENCY_RISK") return getTranslation("statusSpecificTransparencyRisk", lang);
    return getTranslation("statusMinimalRisk", lang);
  }

  private translateCompliance(status: string, lang: Language): string {
    if (status === "PROHIBITED") return getTranslation("verdictProhibited", lang);
    if (status === "NON_COMPLIANT") return getTranslation("verdictNonCompliant", lang);
    if (status === "PARTIALLY_COMPLIANT") return getTranslation("verdictPartiallyCompliant", lang);
    return getTranslation("verdictCompliant", lang);
  }

  private translateAlignment(status: AlignmentStatus, lang: Language): string {
    if (status === "FULLY_ALIGNED") return getTranslation("alignmentFullyAligned", lang);
    if (status === "SUBSTANTIALLY_ALIGNED") return getTranslation("alignmentSubstantiallyAligned", lang);
    if (status === "PARTIALLY_ALIGNED") return getTranslation("alignmentPartiallyAligned", lang);
    return getTranslation("alignmentNotAligned", lang);
  }

  private attachEventListeners(): void {
    // EN: Option selection listener | ES: Escuchador de seleccion de opcion
    const radios = this.container.querySelectorAll<HTMLInputElement>(".decision-radio");
    radios.forEach((r) => {
      r.addEventListener("change", () => {
        actions.selectOption(r.value);
      });
    });

    // EN: Rationale input listener | ES: Escuchador de entrada de justificacion
    const textarea = this.container.querySelector<HTMLTextAreaElement>("#input-user-rationale");
    if (textarea) {
      textarea.addEventListener("input", () => {
        actions.setUserRationale(textarea.value);
      });
    }

    // EN: Framework toggle listeners | ES: Escuchadores de alternancia de marcos
    const cbs = this.container.querySelectorAll<HTMLInputElement>(".cb-framework");
    cbs.forEach((cb) => {
      cb.addEventListener("change", () => {
        actions.toggleFramework(cb.value);
      });
    });

    // EN: Submit button listener reading live state from store | ES: Escuchador de boton de envio leyendo estado vivo desde el store
    const submitBtn = this.container.querySelector<HTMLButtonElement>("#btn-execute-eval");
    if (submitBtn) {
      submitBtn.addEventListener("click", async () => {
        const { currentCase, selectedOptionId, userRationale, selectedFrameworks } = appStore.getState();
        if (currentCase && selectedOptionId && userRationale.trim().length >= 10) {
          await actions.submitDecisionEvaluation(
            currentCase.id,
            selectedOptionId,
            userRationale,
            selectedFrameworks,
          );
        }
      });
    }

    // EN: Error retry button | ES: Boton de reintento ante error
    const retryBtn = this.container.querySelector<HTMLButtonElement>("#btn-dismiss-error");
    if (retryBtn) {
      retryBtn.addEventListener("click", async () => {
        await actions.retryLastOperation();
      });
    }
  }
}
