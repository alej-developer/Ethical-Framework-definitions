/** EN: Steps 2, 3, and Global Reference Legislation view component with compact framework filtering, surgical rationale editing, and detailed per-framework audit results. | ES: Componente de vistas para los Pasos 2, 3 y Legislacion Global de Consulta con filtrado compacto de marcos, edicion quirurgica de justificacion y auditoria detallada por marco. */

import {
  localizeCaseStudy,
  localizeDimension,
  localizeFrameworkInfo,
  localizeReferenceFramework,
  localizeSeverity,
} from "../i18n/content_es.ts";
import { getTranslation, Translations } from "../i18n/translations.ts";
import { actions, appStore } from "../state/store.ts";
import {
  ActiveStep,
  AlignmentStatus,
  BindingLevel,
  CaseStudy,
  DecisionImpactResponse,
  FrameworkAssessment,
  FrameworkInfo,
  FrameworkRegion,
  Language,
  ReferenceFrameworkInfo,
  RegionFilter,
} from "../types/index.ts";
import { escapeHtml, isSafeHttpsUrl } from "../utils/escape_html.ts";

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
  activeStep: ActiveStep;
  regionFilter: RegionFilter;
  referenceRegionFilter: RegionFilter;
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
        activeStep: state.activeStep,
        regionFilter: state.regionFilter,
        referenceRegionFilter: state.referenceRegionFilter,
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
        if (
          prevSlice &&
          prevSlice.activeStep === slice.activeStep &&
          prevSlice.regionFilter === slice.regionFilter &&
          prevSlice.referenceRegionFilter === slice.referenceRegionFilter &&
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

        this.render(slice);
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

  private render(slice: DecisionPaneSlice): void {
    if (slice.activeStep === "reference") {
      this.renderReferenceView(slice);
      return;
    }
    if (slice.activeStep === 3) {
      this.renderResultsView(slice);
      return;
    }
    this.renderDecisionView(slice);
  }

  private renderErrorAlert(errorMessage: string | null, isLoading: boolean, lang: Language): string {
    if (!errorMessage) return "";
    return `
      <div class="alert-error" role="alert" aria-live="assertive">
        <span><strong>${getTranslation("errorTitle", lang)}:</strong> ${escapeHtml(errorMessage)}</span>
        <button type="button" id="btn-dismiss-error" class="btn-secondary" ${isLoading ? "disabled" : ""}>${getTranslation("retryButtonText", lang)}</button>
      </div>
    `;
  }

  private renderDecisionView(slice: DecisionPaneSlice): void {
    const {
      currentCase,
      selectedOptionId,
      userRationale,
      selectedFrameworks,
      availableFrameworks,
      regionFilter,
      isLoading,
      errorMessage,
      language: lang,
    } = slice;

    const localizedCase = currentCase ? localizeCaseStudy(currentCase, lang) : null;
    const localizedFrameworks = availableFrameworks.map((f) => localizeFrameworkInfo(f, lang));

    const isRationaleValid = userRationale.trim().length >= 10;
    const canSubmit = Boolean(localizedCase && selectedOptionId && isRationaleValid && !isLoading);

    const visibleFrameworks =
      regionFilter === "ALL"
        ? localizedFrameworks
        : localizedFrameworks.filter((f) => f.region === regionFilter);

    this.container.innerHTML = `
      <section class="surface-card ${isLoading ? "is-loading" : ""}" aria-busy="${isLoading ? "true" : "false"}">
        ${this.renderErrorAlert(errorMessage, isLoading, lang)}

        ${
          !localizedCase
            ? `
          <div class="empty-state">
            <p class="empty-state-title">${getTranslation("emptyStateTitle", lang)}</p>
            <p class="empty-state-text">${getTranslation("selectCaseForDecisionsText", lang)}</p>
          </div>
        `
        : `
          <header class="view-header">
            <h2 class="view-title">${getTranslation("decisionTreeHeading", lang)}</h2>
            <p class="view-subtitle">${getTranslation("decisionTreeDesc", lang)}</p>
          </header>

          <!-- EN: Decision Alternatives | ES: Alternativas de Decision -->
          <fieldset class="section-block decision-fieldset">
            <legend class="section-heading">${getTranslation("decisionTreeHeading", lang)}</legend>
            <div class="decision-tree-group" role="radiogroup" aria-label="${escapeHtml(getTranslation("decisionTreeHeading", lang))}">
              ${localizedCase.decision_options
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
                    <div class="option-header-row">
                      <strong class="option-title">${escapeHtml(opt.title)}</strong>
                      <span class="option-strategy-chip">${escapeHtml(opt.strategy)}</span>
                    </div>
                    <p class="option-desc">${escapeHtml(opt.description)}</p>
                    <div class="modifier-chips-row" aria-label="Estimated Impact Modifiers">
                      ${Object.entries(opt.dimension_modifiers)
                        .map(([dim, val]) => {
                          const sign = val > 0 ? "+" : "";
                          const cls = val > 0 ? "positive" : val < 0 ? "negative" : "neutral";
                          return `<span class="modifier-chip ${cls}">${escapeHtml(localizeDimension(dim, lang))} ${sign}${val.toFixed(2)}</span>`;
                        })
                        .join("")}
                    </div>
                  </div>
                </label>
              `,
          )
          .join("")}
            </div>
          </fieldset>

          <!-- EN: Rationale Input | ES: Justificacion de la Decision -->
          <div class="section-block">
            <label for="input-user-rationale" class="section-heading">${getTranslation("rationaleHeading", lang)}</label>
            <textarea
              id="input-user-rationale"
              class="rationale-input"
              placeholder="${escapeHtml(getTranslation("rationalePlaceholder", lang))}"
              aria-describedby="rationale-hint"
            >${escapeHtml(userRationale)}</textarea>
            <div id="rationale-hint" class="form-hint">
              <span>${getTranslation("rationaleMinCharsNote", lang)}</span>
              <span id="rationale-char-count" class="tabular-num">${userRationale.trim().length} ${getTranslation("charsLabel", lang)}</span>
            </div>
          </div>

          <!-- EN: Compact Filterable Regulatory Frameworks Selector | ES: Selector Compacto y Filtrable de Marcos Regulatorios -->
          <div class="section-block">
            <div class="framework-toolbar">
              <div>
                <h3 class="section-heading">${getTranslation("frameworksHeading", lang)}</h3>
                <p class="section-subtitle tabular-num">${selectedFrameworks.length} / ${availableFrameworks.length} ${getTranslation("selectedFrameworksCountLabel", lang)}</p>
              </div>
              <div class="framework-quick-actions">
                <button type="button" id="btn-select-all-fw" class="btn-chip">${getTranslation("selectAllBtn", lang)}</button>
                <button type="button" id="btn-select-binding-fw" class="btn-chip">${getTranslation("selectBindingOnlyBtn", lang)}</button>
              </div>
            </div>

            <div class="region-filter-bar" role="group" aria-label="Filter by region">
              <button type="button" class="filter-pill ${regionFilter === "ALL" ? "active" : ""}" data-region-filter="ALL">
                ${getTranslation("filterAllRegions", lang)} (${availableFrameworks.length})
              </button>
              ${REGION_ORDER.map((r) => {
            const count = availableFrameworks.filter((f) => f.region === r).length;
            if (count === 0) return "";
            return `
                  <button type="button" class="filter-pill ${regionFilter === r ? "active" : ""}" data-region-filter="${r}">
                    ${getTranslation(REGION_LABEL[r], lang)} (${count})
                  </button>`;
          }).join("")}
            </div>

            <div class="frameworks-compact-grid">
              ${visibleFrameworks
          .map(
            (f) => `
                <label class="framework-card ${selectedFrameworks.includes(f.id) ? "selected" : ""}" for="cb-framework-${escapeHtml(f.id)}">
                  <input
                    type="checkbox"
                    id="cb-framework-${escapeHtml(f.id)}"
                    class="cb-framework"
                    value="${escapeHtml(f.id)}"
                    ${selectedFrameworks.includes(f.id) ? "checked" : ""}
                  />
                  <div class="framework-card-body">
                    <div class="framework-card-top">
                      <strong class="framework-card-title">${escapeHtml(f.name)}</strong>
                    </div>
                    <div class="framework-card-meta">
                      <span class="meta-chip">${escapeHtml(f.jurisdiction)}</span>
                      <span class="meta-chip binding-chip binding-${escapeHtml(f.binding_level.toLowerCase())}">${getTranslation(BINDING_LABEL[f.binding_level], lang)}</span>
                    </div>
                  </div>
                </label>`,
          )
          .join("")}
            </div>
          </div>

          <!-- EN: Step 2 Footer Actions | ES: Acciones de Pie del Paso 2 -->
          <footer class="step-footer">
            <button type="button" id="btn-back-to-case" class="btn-secondary">
              ${getTranslation("backToCaseBtn", lang)}
            </button>
            <button
              type="button"
              id="btn-execute-eval"
              class="btn-primary"
              ${!canSubmit ? "disabled" : ""}
              aria-busy="${isLoading ? "true" : "false"}"
            >
              ${isLoading ? getTranslation("evaluatingText", lang) : getTranslation("submitButtonText", lang)}
            </button>
          </footer>
        `
      }
      </section>
    `;

    this.attachDecisionListeners();
  }

  private renderResultsView(slice: DecisionPaneSlice): void {
    const { latestImpact: impact, availableFrameworks, isLoading, errorMessage, language: lang } = slice;

    this.container.innerHTML = `
      <section class="surface-card ${isLoading ? "is-loading" : ""}" aria-live="polite" aria-busy="${isLoading ? "true" : "false"}">
        ${this.renderErrorAlert(errorMessage, isLoading, lang)}

        <header class="view-header">
          <h2 class="view-title">${getTranslation("evaluationResultsHeading", lang)}</h2>
        </header>

        ${!impact
        ? `
          <div class="empty-state">
            <p class="empty-state-title">${getTranslation("emptyStateTitle", lang)}</p>
            <p class="empty-state-text">${getTranslation("emptyStateDesc", lang)}</p>
            <div class="empty-state-action">
              <button type="button" id="btn-adjust-decision" class="btn-primary">${getTranslation("adjustDecisionBtn", lang)}</button>
            </div>
          </div>
        `
        : `
          <!-- EN: Top Summary Row: Verdict + Alignment Index | ES: Fila Resumen Superior: Veredicto + Indice de Alineacion -->
          <div class="results-hero-grid">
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

            <div class="alignment-hero-card">
              <span class="matrix-dim-name">${getTranslation("overallAlignmentHeading", lang)}</span>
              <span class="alignment-hero-score tabular-num">${impact.matrix.overall_alignment.toFixed(3)}</span>
            </div>
          </div>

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

          <!-- EN: Per-Framework Statutory & Alignment Audit | ES: Auditoria Individual por Marco Regulatorio -->
          <div class="section-block">
            <h3 class="section-heading">${getTranslation("frameworkBreakdownHeading", lang)} (${impact.framework_assessments.length})</h3>
            <div class="framework-audit-list">
              ${impact.framework_assessments
          .map((fa) => this.renderFrameworkAssessmentCard(fa, availableFrameworks, lang))
          .join("")}
            </div>
          </div>

          <!-- EN: Trade-Off Analysis & Recommendations | ES: Analisis de Compensaciones y Recomendaciones -->
          <div class="results-narrative-grid">
            <div class="section-block">
              <h3 class="section-heading">${getTranslation("tradeOffHeading", lang)}</h3>
              <div class="tradeoff-box">
                <p>${escapeHtml(impact.trade_off_analysis)}</p>
              </div>
            </div>

            <div class="section-block">
              <h3 class="section-heading">${getTranslation("recommendationsHeading", lang)}</h3>
              <ul class="recs-list">
                ${impact.recommendations.map((rec) => `<li>${escapeHtml(rec)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <footer class="step-footer">
            <button type="button" id="btn-adjust-decision" class="btn-secondary">
              ${getTranslation("adjustDecisionBtn", lang)}
            </button>
          </footer>
        `
      }
      </section>
    `;

    this.attachCommonListeners();
    const adjustBtn = this.container.querySelector<HTMLButtonElement>("#btn-adjust-decision");
    if (adjustBtn) {
      adjustBtn.addEventListener("click", () => {
        actions.setActiveStep(2);
      });
    }
  }

  private renderReferenceView(slice: DecisionPaneSlice): void {
    const { referenceFrameworks, referenceRegionFilter, language: lang } = slice;
    const localizedRefs = referenceFrameworks.map((item) => localizeReferenceFramework(item, lang));
    const filtered =
      referenceRegionFilter === "ALL"
        ? localizedRefs
        : localizedRefs.filter((item) => item.region === referenceRegionFilter);

    this.container.innerHTML = `
      <section class="surface-card">
        <header class="view-header">
          <h2 class="view-title">${getTranslation("referenceLegislationHeading", lang)}</h2>
          <p class="view-subtitle">${getTranslation("referenceLegislationDesc", lang)}</p>
        </header>

        <div class="region-filter-bar" role="group" aria-label="Filter reference legislation by region">
          <button type="button" class="filter-pill ${referenceRegionFilter === "ALL" ? "active" : ""}" data-ref-filter="ALL">
            ${getTranslation("filterAllRegions", lang)} (${referenceFrameworks.length})
          </button>
          ${REGION_ORDER.map((r) => {
      const count = referenceFrameworks.filter((item) => item.region === r).length;
      if (count === 0) return "";
      return `
              <button type="button" class="filter-pill ${referenceRegionFilter === r ? "active" : ""}" data-ref-filter="${r}">
                ${getTranslation(REGION_LABEL[r], lang)} (${count})
              </button>`;
    }).join("")}
        </div>

        <div class="reference-cards-grid">
          ${filtered
        .map(
          (item) => `
            <article class="reg-card reference-card">
              <div class="framework-card-top">
                <strong class="reg-card-title">${escapeHtml(item.name)}</strong>
                <span class="meta-chip binding-chip binding-${escapeHtml(item.binding_level.toLowerCase())}">${getTranslation(BINDING_LABEL[item.binding_level], lang)}</span>
              </div>
              <div class="framework-card-meta">
                <span class="meta-chip">${escapeHtml(item.jurisdiction)}</span>
                <span class="meta-chip tabular-num">${escapeHtml(item.year)}</span>
              </div>
              <p class="reg-card-body">${escapeHtml(item.summary)}</p>
              <span class="reference-item-source">${getTranslation("officialReferenceLabel", lang)}: ${escapeHtml(item.official_reference)}</span>
              ${
                isSafeHttpsUrl(item.document_url)
                  ? `<div class="world-law-action"><a href="${escapeHtml(item.document_url)}" target="_blank" rel="noopener noreferrer" class="btn-chip btn-doc-link">${getTranslation("officialDocumentLinkText", lang)}</a></div>`
                  : ""
              }
            </article>`,
        )
        .join("")}
        </div>
      </section>
    `;

    this.container.querySelectorAll<HTMLButtonElement>("[data-ref-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-ref-filter") as RegionFilter | null;
        if (val) actions.setReferenceRegionFilter(val);
      });
    });
  }

  private renderFrameworkAssessmentCard(
    fa: FrameworkAssessment,
    available: FrameworkInfo[],
    lang: Language,
  ): string {
    const rawInfo = available.find((f) => f.id === fa.framework);
    const info = rawInfo ? localizeFrameworkInfo(rawInfo, lang) : undefined;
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
              <span class="status-badge ${f.severity === "CRITICAL" || f.severity === "HIGH" ? "mismatch" : "match"}">${escapeHtml(localizeSeverity(f.severity, lang))}</span>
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

  private renderDimensionCard(name: string, baseline: number, current: number, delta: number, lang: Language): string {
    const sign = delta > 0 ? "+" : "";
    const deltaClass = delta > 0 ? "positive" : delta < 0 ? "negative" : "neutral";
    const pct = Math.max(0, Math.min(100, Math.round(current * 100)));
    const barClass = current >= 0.7 ? "bar-good" : current >= 0.4 ? "bar-warn" : "bar-low";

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
        <div class="score-bar" aria-hidden="true">
          <div class="score-bar-fill ${barClass}" style="width: ${pct}%"></div>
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

  private attachCommonListeners(): void {
    const retryBtn = this.container.querySelector<HTMLButtonElement>("#btn-dismiss-error");
    if (retryBtn) {
      retryBtn.addEventListener("click", async () => {
        await actions.retryLastOperation();
      });
    }
  }

  private attachDecisionListeners(): void {
    this.attachCommonListeners();

    this.container.querySelectorAll<HTMLInputElement>(".decision-radio").forEach((r) => {
      r.addEventListener("change", () => actions.selectOption(r.value));
    });

    const textarea = this.container.querySelector<HTMLTextAreaElement>("#input-user-rationale");
    if (textarea) {
      textarea.addEventListener("input", () => actions.setUserRationale(textarea.value));
    }

    this.container.querySelectorAll<HTMLInputElement>(".cb-framework").forEach((cb) => {
      cb.addEventListener("change", () => actions.toggleFramework(cb.value));
    });

    this.container.querySelectorAll<HTMLButtonElement>("[data-region-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-region-filter") as RegionFilter | null;
        if (val) actions.setRegionFilter(val);
      });
    });

    this.container.querySelector<HTMLButtonElement>("#btn-select-all-fw")?.addEventListener("click", () => {
      actions.selectAllFrameworks();
    });

    this.container.querySelector<HTMLButtonElement>("#btn-select-binding-fw")?.addEventListener("click", () => {
      actions.selectBindingFrameworks();
    });

    this.container.querySelector<HTMLButtonElement>("#btn-back-to-case")?.addEventListener("click", () => {
      actions.setActiveStep(1);
    });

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
  }
}
