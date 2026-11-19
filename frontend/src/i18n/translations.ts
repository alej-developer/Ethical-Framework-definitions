/** EN: Centralized internationalization dictionary providing runtime English and Spanish translations. | ES: Diccionario de internacionalizacion centralizado que proporciona traducciones en tiempo de ejecucion en ingles y espanol. */

export type Language = "en" | "es";

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  architectureBadge: string;
  skipToContent: string;
  languageToggle: string;
  step1Label: string;
  step2Label: string;
  step3Label: string;
  stepReferenceLabel: string;
  nextToDecisionBtn: string;
  backToCaseBtn: string;
  adjustDecisionBtn: string;
  filterAllRegions: string;
  selectAllBtn: string;
  selectBindingOnlyBtn: string;
  selectedFrameworksCountLabel: string;
  caseStudiesSectionTitle: string;
  caseStudiesSectionDesc: string;
  selectCasePrompt: string;
  dilemmaHeading: string;
  contextHeading: string;
  artifactsHeading: string;
  artifactsDesc: string;
  colSampleText: string;
  colVariety: string;
  colExpected: string;
  colObserved: string;
  colConfidence: string;
  baselineMatrixHeading: string;
  baselineMatrixDesc: string;
  regulatoryHeading: string;
  decisionTreeHeading: string;
  decisionTreeDesc: string;
  optionStrategyLabel: string;
  rationaleHeading: string;
  rationalePlaceholder: string;
  rationaleMinCharsNote: string;
  frameworksHeading: string;
  referenceLegislationHeading: string;
  referenceLegislationToggle: string;
  referenceLegislationDesc: string;
  officialReferenceLabel: string;
  regionEurope: string;
  regionAmericas: string;
  regionAsiaPacific: string;
  regionAfrica: string;
  regionInternational: string;
  bindingLegallyBinding: string;
  bindingVoluntaryStandard: string;
  bindingProposedLegislation: string;
  submitButtonText: string;
  evaluatingText: string;
  evaluationResultsHeading: string;
  overallAlignmentHeading: string;
  dimensionTransparency: string;
  dimensionAccountability: string;
  dimensionFairness: string;
  baselineLabel: string;
  decisionLabel: string;
  deltaLabel: string;
  riskTierLabel: string;
  complianceStatusLabel: string;
  frameworkBreakdownHeading: string;
  alignmentStatusLabel: string;
  alignmentFullyAligned: string;
  alignmentSubstantiallyAligned: string;
  alignmentPartiallyAligned: string;
  alignmentNotAligned: string;
  metricsLabel: string;
  findingsLabel: string;
  noFindingsText: string;
  tradeOffHeading: string;
  recommendationsHeading: string;
  emptyStateTitle: string;
  emptyStateDesc: string;
  loadingCasesText: string;
  loadingCaseSpecText: string;
  selectCaseForDecisionsText: string;
  charsLabel: string;
  wasLabel: string;
  loadingStatusText: string;
  errorTitle: string;
  retryButtonText: string;
  statusMinimalRisk: string;
  statusSpecificTransparencyRisk: string;
  statusHighRisk: string;
  statusUnacceptableRisk: string;
  verdictCompliant: string;
  verdictPartiallyCompliant: string;
  verdictNonCompliant: string;
  verdictProhibited: string;
}

export const dictionary: Record<Language, Translations> = {
  en: {
    appTitle: "AI Ethics Interactive Simulator",
    appSubtitle: "Computational Linguistics Statutory & Value-Alignment Engine",
    architectureBadge: "Clean Architecture / SOLID",
    skipToContent: "Skip to main content",
    languageToggle: "ES",
    step1Label: "1. Case & Evidence",
    step2Label: "2. Decision & Frameworks",
    step3Label: "3. Results & Audit",
    stepReferenceLabel: "Global Legislation",
    nextToDecisionBtn: "Continue to Decision & Frameworks →",
    backToCaseBtn: "← Back to Case Study",
    adjustDecisionBtn: "← Adjust Decision or Frameworks",
    filterAllRegions: "All",
    selectAllBtn: "Select all",
    selectBindingOnlyBtn: "Binding laws only",
    selectedFrameworksCountLabel: "selected",
    caseStudiesSectionTitle: "Case Study & Empirical Evidence",
    caseStudiesSectionDesc: "Empirical failure modes and benchmark evaluation corpus",
    selectCasePrompt: "Select Case Study",
    dilemmaHeading: "Ethical Dilemma",
    contextHeading: "Operational Context",
    artifactsHeading: "Linguistic Artifacts Corpus",
    artifactsDesc: "Sample tokens evaluated across dialects and demographic varieties",
    colSampleText: "Sample Text",
    colVariety: "Dialect / Variety",
    colExpected: "Expected Output",
    colObserved: "Observed Output",
    colConfidence: "Confidence",
    baselineMatrixHeading: "Predefined Baseline Ethical Matrix",
    baselineMatrixDesc: "Initial quantitative scores prior to user decision intervention",
    regulatoryHeading: "Statutory & Regulatory Implications",
    decisionTreeHeading: "2. Decision Tree & Policy Intervention",
    decisionTreeDesc: "Select an architectural intervention to address the ethical dilemma",
    optionStrategyLabel: "Strategy",
    rationaleHeading: "Decision Justification & Rationale",
    rationalePlaceholder: "Articulate your ethical reasoning and justification for the chosen intervention strategy (minimum 10 characters)...",
    rationaleMinCharsNote: "Minimum 10 characters required for statutory audit logging.",
    frameworksHeading: "Target Regulatory Frameworks",
    referenceLegislationHeading: "Global AI Legislation Reference (Consultation)",
    referenceLegislationToggle: "Consult additional global laws, bills & treaties",
    referenceLegislationDesc: "Additional documented AI legislation and international instruments outside the 15 executable evaluators, provided for global regulatory context.",
    officialReferenceLabel: "Official reference",
    regionEurope: "Europe",
    regionAmericas: "Americas",
    regionAsiaPacific: "Asia-Pacific",
    regionAfrica: "Africa",
    regionInternational: "International",
    bindingLegallyBinding: "Binding law",
    bindingVoluntaryStandard: "Voluntary",
    bindingProposedLegislation: "Proposed bill",
    submitButtonText: "Execute Ethical Evaluation",
    evaluatingText: "Simulating Impact Across Frameworks...",
    evaluationResultsHeading: "3. Real-Time Impact & Statutory Compliance",
    overallAlignmentHeading: "Consolidated Ethical Alignment Index",
    dimensionTransparency: "Transparency",
    dimensionAccountability: "Accountability",
    dimensionFairness: "Fairness",
    baselineLabel: "Baseline",
    decisionLabel: "Decision",
    deltaLabel: "Delta",
    riskTierLabel: "Consolidated Regulatory Risk Tier",
    complianceStatusLabel: "Statutory Compliance Verdict",
    frameworkBreakdownHeading: "Per-Framework Statutory & Alignment Audit",
    alignmentStatusLabel: "Alignment",
    alignmentFullyAligned: "Fully Aligned",
    alignmentSubstantiallyAligned: "Substantially Aligned",
    alignmentPartiallyAligned: "Partially Aligned",
    alignmentNotAligned: "Not Aligned",
    metricsLabel: "Metrics",
    findingsLabel: "Findings",
    noFindingsText: "No statutory findings or violations detected under this framework.",
    tradeOffHeading: "Qualitative Trade-Off Analysis",
    recommendationsHeading: "Statutory Remediation Directives",
    emptyStateTitle: "Simulation Pending",
    emptyStateDesc: "Select a decision alternative from the tree above and click 'Execute Ethical Evaluation' to compute real-time statutory metrics.",
    loadingCasesText: "Loading computational linguistics cases...",
    loadingCaseSpecText: "Loading selected case specification...",
    selectCaseForDecisionsText: "Select a case study to display decision alternatives.",
    charsLabel: "chars",
    wasLabel: "was",
    loadingStatusText: "Loading...",
    errorTitle: "Simulation Error",
    retryButtonText: "Retry",
    statusMinimalRisk: "Minimal Risk",
    statusSpecificTransparencyRisk: "Specific Transparency Risk",
    statusHighRisk: "High Risk (Annex III)",
    statusUnacceptableRisk: "Unacceptable Risk (Prohibited)",
    verdictCompliant: "Compliant",
    verdictPartiallyCompliant: "Partially Compliant",
    verdictNonCompliant: "Non-Compliant",
    verdictProhibited: "Prohibited by Law",
  },
  es: {
    appTitle: "Simulador Interactivo de Etica en IA",
    appSubtitle: "Motor de Cumplimiento Estatutario y Alineacion de Valores para Linguistica Computacional",
    architectureBadge: "Arquitectura Limpia / SOLID",
    skipToContent: "Saltar al contenido principal",
    languageToggle: "EN",
    step1Label: "1. Caso y Evidencia",
    step2Label: "2. Decisión y Marcos",
    step3Label: "3. Resultados y Auditoría",
    stepReferenceLabel: "Legislación Global",
    nextToDecisionBtn: "Continuar a Decisión y Marcos →",
    backToCaseBtn: "← Volver al Caso",
    adjustDecisionBtn: "← Ajustar Decisión o Marcos",
    filterAllRegions: "Todos",
    selectAllBtn: "Seleccionar todos",
    selectBindingOnlyBtn: "Solo leyes vinculantes",
    selectedFrameworksCountLabel: "seleccionados",
    caseStudiesSectionTitle: "Caso de Estudio y Evidencia Empírica",
    caseStudiesSectionDesc: "Modos de fallo empiricos y corpus de evaluacion de referencia",
    selectCasePrompt: "Seleccionar Caso de Estudio",
    dilemmaHeading: "Dilema Etico",
    contextHeading: "Contexto Operativo",
    artifactsHeading: "Corpus de Artefactos Linguisticos",
    artifactsDesc: "Muestras textuales evaluadas a traves de dialectos y variedades demograficas",
    colSampleText: "Texto de Muestra",
    colVariety: "Dialecto / Variedad",
    colExpected: "Salida Esperada",
    colObserved: "Salida Observada",
    colConfidence: "Confianza",
    baselineMatrixHeading: "Matriz Etica Base Predefinida",
    baselineMatrixDesc: "Puntuaciones cuantitativas iniciales previas a la intervencion del usuario",
    regulatoryHeading: "Implicaciones Estatutarias y Regulatorias",
    decisionTreeHeading: "2. Arbol de Decision e Intervencion de Politicas",
    decisionTreeDesc: "Seleccione una intervencion arquitectonica para abordar el dilema etico",
    optionStrategyLabel: "Estrategia",
    rationaleHeading: "Justificacion y Razonamiento de la Decision",
    rationalePlaceholder: "Articule su razonamiento etico y justificacion para la estrategia elegida (minimo 10 caracteres)...",
    rationaleMinCharsNote: "Se requieren minimo 10 caracteres para el registro de auditoria estatutaria.",
    frameworksHeading: "Marcos Regulatorios Objetivo",
    referenceLegislationHeading: "Legislacion Global de IA (Solo Consulta)",
    referenceLegislationToggle: "Consultar otras leyes, proyectos y tratados globales",
    referenceLegislationDesc: "Legislaciones e instrumentos internacionales adicionales fuera de los 15 evaluadores ejecutables, disponibles como referencia normativa global.",
    officialReferenceLabel: "Referencia oficial",
    regionEurope: "Europa",
    regionAmericas: "Americas",
    regionAsiaPacific: "Asia-Pacifico",
    regionAfrica: "Africa",
    regionInternational: "Internacional",
    bindingLegallyBinding: "Ley vinculante",
    bindingVoluntaryStandard: "Voluntario",
    bindingProposedLegislation: "Proyecto de ley",
    submitButtonText: "Ejecutar Evaluacion Etica",
    evaluatingText: "Simulando Impacto a Traves de los Marcos...",
    evaluationResultsHeading: "3. Impacto en Tiempo Real y Cumplimiento Estatutario",
    overallAlignmentHeading: "Indice Consolidado de Alineacion Etica",
    dimensionTransparency: "Transparencia",
    dimensionAccountability: "Rendicion de Cuentas",
    dimensionFairness: "Equidad",
    baselineLabel: "Base",
    decisionLabel: "Decision",
    deltaLabel: "Delta",
    riskTierLabel: "Nivel Consolidado de Riesgo Regulatorio",
    complianceStatusLabel: "Veredicto de Cumplimiento Estatutario",
    frameworkBreakdownHeading: "Auditoria Individual por Marco Regulatorio",
    alignmentStatusLabel: "Alineacion",
    alignmentFullyAligned: "Totalmente Alineado",
    alignmentSubstantiallyAligned: "Sustancialmente Alineado",
    alignmentPartiallyAligned: "Parcialmente Alineado",
    alignmentNotAligned: "No Alineado",
    metricsLabel: "Metricas",
    findingsLabel: "Hallazgos",
    noFindingsText: "No se detectaron hallazgos ni incumplimientos bajo este marco.",
    tradeOffHeading: "Analisis Cualitativo de Compensaciones",
    recommendationsHeading: "Directivas Estatutarias de Subsanacion",
    emptyStateTitle: "Simulacion Pendiente",
    emptyStateDesc: "Seleccione una alternativa de decision del arbol superior y haga clic en 'Ejecutar Evaluacion Etica' para calcular metricas estatutarias en tiempo real.",
    loadingCasesText: "Cargando casos de linguistica computacional...",
    loadingCaseSpecText: "Cargando especificacion del caso seleccionado...",
    selectCaseForDecisionsText: "Seleccione un caso de estudio para mostrar alternativas de decision.",
    charsLabel: "caracteres",
    wasLabel: "antes",
    loadingStatusText: "Cargando...",
    errorTitle: "Error de Simulacion",
    retryButtonText: "Reintentar",
    statusMinimalRisk: "Riesgo Minimo",
    statusSpecificTransparencyRisk: "Riesgo Especifico de Transparencia",
    statusHighRisk: "Alto Riesgo (Anexo III)",
    statusUnacceptableRisk: "Riesgo Inaceptable (Prohibido)",
    verdictCompliant: "Cumple",
    verdictPartiallyCompliant: "Cumplimiento Parcial",
    verdictNonCompliant: "No Cumple",
    verdictProhibited: "Prohibido por Ley",
  },
};

export function getTranslation(key: keyof Translations, lang: Language): string {
  // EN: Retrieve translation by key and language | ES: Recuperar traduccion por clave e idioma
  return dictionary[lang][key] || dictionary.en[key] || String(key);
}
