/** EN: Centralized internationalization dictionary providing runtime English and Spanish translations. | ES: Diccionario de internacionalizacion centralizado que proporciona traducciones en tiempo de ejecucion en ingles y espanol. */

export type Language = "en" | "es";

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  architectureBadge: string;
  skipToContent: string;
  languageToggle: string;
  stepMapLabel: string;
  step1Label: string;
  step2Label: string;
  step3Label: string;
  stepReferenceLabel: string;
  mapDashboardTitle: string;
  mapDashboardSubtitle: string;
  startSimulatorBtn: string;
  kpiTotalFrameworks: string;
  kpiBindingLaws: string;
  kpiProposedBills: string;
  kpiVoluntaryStandards: string;
  mapLegendBinding: string;
  mapLegendProposed: string;
  mapLegendVoluntary: string;
  mapLegendUncovered: string;
  mapHintSelect: string;
  mapClearSelection: string;
  executableBadge: string;
  referenceBadge: string;
  simulateWithFrameworkBtn: string;
  officialDocumentLinkText: string;
  internationalInstrumentsLabel: string;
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
    stepMapLabel: "Global Map",
    step1Label: "1. Case & Evidence",
    step2Label: "2. Decision & Frameworks",
    step3Label: "3. Results & Audit",
    stepReferenceLabel: "Global Legislation",
    mapDashboardTitle: "Global AI Legislation Atlas",
    mapDashboardSubtitle: "Explore active AI laws, proposed bills, and international standards worldwide before launching the ethics simulator.",
    startSimulatorBtn: "Open Case Simulator →",
    kpiTotalFrameworks: "Documented Frameworks",
    kpiBindingLaws: "Binding Laws",
    kpiProposedBills: "Proposed Bills",
    kpiVoluntaryStandards: "Voluntary & Intl.",
    mapLegendBinding: "Binding Law",
    mapLegendProposed: "Proposed Bill",
    mapLegendVoluntary: "Voluntary / Strategy",
    mapLegendUncovered: "Not in catalogue",
    mapHintSelect: "Select any highlighted country or international strip on the map to inspect its active AI legislation.",
    mapClearSelection: "Show all territories",
    executableBadge: "Simulator Evaluator",
    referenceBadge: "Consultation",
    simulateWithFrameworkBtn: "Evaluate in simulator →",
    officialDocumentLinkText: "Official document ↗",
    internationalInstrumentsLabel: "International & Continental Instruments",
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
    appTitle: "Simulador Interactivo de Ética en IA",
    appSubtitle: "Motor de Cumplimiento Estatutario y Alineación de Valores para Lingüística Computacional",
    architectureBadge: "Arquitectura Limpia / SOLID",
    skipToContent: "Saltar al contenido principal",
    languageToggle: "EN",
    stepMapLabel: "Mapa Mundial",
    step1Label: "1. Caso y Evidencia",
    step2Label: "2. Decisión y Marcos",
    step3Label: "3. Resultados y Auditoría",
    stepReferenceLabel: "Legislación Global",
    mapDashboardTitle: "Atlas Global de Legislación en IA",
    mapDashboardSubtitle: "Explora leyes vigentes, proyectos de ley y estándares internacionales en todo el mundo antes de iniciar el simulador ético.",
    startSimulatorBtn: "Iniciar Simulador de Casos →",
    kpiTotalFrameworks: "Marcos Documentados",
    kpiBindingLaws: "Leyes Vinculantes",
    kpiProposedBills: "Proyectos de Ley",
    kpiVoluntaryStandards: "Voluntarios e Internac.",
    mapLegendBinding: "Ley Vinculante",
    mapLegendProposed: "Proyecto de Ley",
    mapLegendVoluntary: "Voluntario / Estrategia",
    mapLegendUncovered: "Sin catálogo",
    mapHintSelect: "Selecciona cualquier país resaltado o la franja internacional en el mapa para consultar su legislación de IA.",
    mapClearSelection: "Ver todos los territorios",
    executableBadge: "Evaluable en Simulador",
    referenceBadge: "Solo Consulta",
    simulateWithFrameworkBtn: "Evaluar en simulador →",
    officialDocumentLinkText: "Ver / Descargar oficial ↗",
    internationalInstrumentsLabel: "Tratados Internacionales y Estrategias Continentales",
    nextToDecisionBtn: "Continuar a Decisión y Marcos →",
    backToCaseBtn: "← Volver al Caso",
    adjustDecisionBtn: "← Ajustar Decisión o Marcos",
    filterAllRegions: "Todos",
    selectAllBtn: "Seleccionar todos",
    selectBindingOnlyBtn: "Solo leyes vinculantes",
    selectedFrameworksCountLabel: "seleccionados",
    caseStudiesSectionTitle: "Caso de Estudio y Evidencia Empírica",
    caseStudiesSectionDesc: "Modos de fallo empíricos y corpus de evaluación de referencia",
    selectCasePrompt: "Seleccionar Caso de Estudio",
    dilemmaHeading: "Dilema Ético",
    contextHeading: "Contexto Operativo",
    artifactsHeading: "Corpus de Artefactos Lingüísticos",
    artifactsDesc: "Muestras textuales evaluadas a través de dialectos y variedades demográficas",
    colSampleText: "Texto de Muestra",
    colVariety: "Dialecto / Variedad",
    colExpected: "Salida Esperada",
    colObserved: "Salida Observada",
    colConfidence: "Confianza",
    baselineMatrixHeading: "Matriz Ética Base Predefinida",
    baselineMatrixDesc: "Puntuaciones cuantitativas iniciales previas a la intervención del usuario",
    regulatoryHeading: "Implicaciones Estatutarias y Regulatorias",
    decisionTreeHeading: "Árbol de Decisión e Intervención de Políticas",
    decisionTreeDesc: "Seleccione una intervención arquitectónica para abordar el dilema ético",
    optionStrategyLabel: "Estrategia",
    rationaleHeading: "Justificación y Razonamiento de la Decisión",
    rationalePlaceholder: "Articule su razonamiento ético y justificación para la estrategia elegida (mínimo 10 caracteres)...",
    rationaleMinCharsNote: "Se requieren mínimo 10 caracteres para el registro de auditoría estatutaria.",
    frameworksHeading: "Marcos Regulatorios Objetivo",
    referenceLegislationHeading: "Legislación Global de IA (Solo Consulta)",
    referenceLegislationToggle: "Consultar otras leyes, proyectos y tratados globales",
    referenceLegislationDesc: "Legislaciones e instrumentos internacionales adicionales fuera de los 15 evaluadores ejecutables, disponibles como referencia normativa global.",
    officialReferenceLabel: "Referencia oficial",
    regionEurope: "Europa",
    regionAmericas: "Américas",
    regionAsiaPacific: "Asia-Pacífico",
    regionAfrica: "África",
    regionInternational: "Internacional",
    bindingLegallyBinding: "Ley vinculante",
    bindingVoluntaryStandard: "Voluntario",
    bindingProposedLegislation: "Proyecto de ley",
    submitButtonText: "Ejecutar Evaluación Ética",
    evaluatingText: "Simulando impacto a través de los marcos...",
    evaluationResultsHeading: "Impacto en Tiempo Real y Cumplimiento Estatutario",
    overallAlignmentHeading: "Índice Consolidado de Alineación Ética",
    dimensionTransparency: "Transparencia",
    dimensionAccountability: "Rendición de Cuentas",
    dimensionFairness: "Equidad",
    baselineLabel: "Base",
    decisionLabel: "Decisión",
    deltaLabel: "Delta",
    riskTierLabel: "Nivel Consolidado de Riesgo Regulatorio",
    complianceStatusLabel: "Veredicto de Cumplimiento Estatutario",
    frameworkBreakdownHeading: "Auditoría Individual por Marco Regulatorio",
    alignmentStatusLabel: "Alineación",
    alignmentFullyAligned: "Totalmente Alineado",
    alignmentSubstantiallyAligned: "Sustancialmente Alineado",
    alignmentPartiallyAligned: "Parcialmente Alineado",
    alignmentNotAligned: "No Alineado",
    metricsLabel: "Métricas",
    findingsLabel: "Hallazgos",
    noFindingsText: "No se detectaron hallazgos ni incumplimientos bajo este marco.",
    tradeOffHeading: "Análisis Cualitativo de Compensaciones",
    recommendationsHeading: "Directivas Estatutarias de Subsanación",
    emptyStateTitle: "Simulación Pendiente",
    emptyStateDesc: "Seleccione una alternativa de decisión del árbol superior y haga clic en «Ejecutar Evaluación Ética» para calcular métricas estatutarias en tiempo real.",
    loadingCasesText: "Cargando casos de lingüística computacional...",
    loadingCaseSpecText: "Cargando especificación del caso seleccionado...",
    selectCaseForDecisionsText: "Seleccione un caso de estudio para mostrar alternativas de decisión.",
    charsLabel: "caracteres",
    wasLabel: "antes",
    loadingStatusText: "Cargando...",
    errorTitle: "Error de Simulación",
    retryButtonText: "Reintentar",
    statusMinimalRisk: "Riesgo Mínimo",
    statusSpecificTransparencyRisk: "Riesgo Específico de Transparencia",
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
