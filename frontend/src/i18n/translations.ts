/** EN: Centralized internationalization dictionary providing formal English, Spanish, French, and German translations. | ES: Diccionario de internacionalizacion centralizado con traducciones formales en ingles, espanol, frances y aleman. */

import { Language } from "../types/index.ts";

export type { Language };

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
    languageToggle: "EN",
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
    decisionTreeHeading: "Decision Tree & Policy Intervention",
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
    evaluatingText: "Simulating impact across frameworks...",
    evaluationResultsHeading: "Real-Time Impact & Statutory Compliance",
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
    languageToggle: "ES",
    stepMapLabel: "Mapa Mundial",
    step1Label: "1. Caso y Evidencia",
    step2Label: "2. Decisión y Marcos",
    step3Label: "3. Resultados y Auditoría",
    stepReferenceLabel: "Legislación Global",
    mapDashboardTitle: "Atlas Global de Legislación en IA",
    mapDashboardSubtitle: "Explore leyes vigentes, proyectos de ley y estándares internacionales en todo el mundo antes de iniciar el simulador ético.",
    startSimulatorBtn: "Iniciar Simulador de Casos →",
    kpiTotalFrameworks: "Marcos Documentados",
    kpiBindingLaws: "Leyes Vinculantes",
    kpiProposedBills: "Proyectos de Ley",
    kpiVoluntaryStandards: "Voluntarios e Internac.",
    mapLegendBinding: "Ley Vinculante",
    mapLegendProposed: "Proyecto de Ley",
    mapLegendVoluntary: "Voluntario / Estrategia",
    mapLegendUncovered: "Sin catálogo",
    mapHintSelect: "Seleccione cualquier país resaltado o la franja internacional en el mapa para consultar su legislación de IA.",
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
    rationaleMinCharsNote: "Se requieren al menos 10 caracteres para el registro de auditoría estatutaria.",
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
  fr: {
    appTitle: "Simulateur Interactif d'Éthique de l'IA",
    appSubtitle: "Moteur de Conformité Réglementaire et d'Alignement des Valeurs en Linguistique Computationnelle",
    architectureBadge: "Architecture Propre / SOLID",
    skipToContent: "Aller au contenu principal",
    languageToggle: "FR",
    stepMapLabel: "Carte Mondiale",
    step1Label: "1. Cas et Preuves",
    step2Label: "2. Décision et Cadres",
    step3Label: "3. Résultats et Audit",
    stepReferenceLabel: "Législation Mondiale",
    mapDashboardTitle: "Atlas Mondial de la Législation sur l'IA",
    mapDashboardSubtitle: "Explorez les lois en vigueur, projets de loi et normes internationales dans le monde avant de lancer le simulateur éthique.",
    startSimulatorBtn: "Ouvrir le Simulateur de Cas →",
    kpiTotalFrameworks: "Cadres Documentés",
    kpiBindingLaws: "Lois Contraignantes",
    kpiProposedBills: "Projets de Loi",
    kpiVoluntaryStandards: "Volontaires et Internat.",
    mapLegendBinding: "Loi Contraignante",
    mapLegendProposed: "Projet de Loi",
    mapLegendVoluntary: "Volontaire / Stratégie",
    mapLegendUncovered: "Hors catalogue",
    mapHintSelect: "Sélectionnez un pays mis en évidence ou la bande internationale sur la carte pour consulter sa législation sur l'IA.",
    mapClearSelection: "Afficher tous les territoires",
    executableBadge: "Évaluable dans le Simulateur",
    referenceBadge: "Consultation Uniquement",
    simulateWithFrameworkBtn: "Évaluer dans le simulateur →",
    officialDocumentLinkText: "Document officiel ↗",
    internationalInstrumentsLabel: "Traités Internationaux et Stratégies Continentales",
    nextToDecisionBtn: "Poursuivre vers Décision et Cadres →",
    backToCaseBtn: "← Retour à l'Étude de Cas",
    adjustDecisionBtn: "← Ajuster la Décision ou les Cadres",
    filterAllRegions: "Tous",
    selectAllBtn: "Tout sélectionner",
    selectBindingOnlyBtn: "Lois contraignantes uniquement",
    selectedFrameworksCountLabel: "sélectionnés",
    caseStudiesSectionTitle: "Étude de Cas et Preuves Empiriques",
    caseStudiesSectionDesc: "Modes de défaillance empiriques et corpus d'évaluation de référence",
    selectCasePrompt: "Sélectionner une Étude de Cas",
    dilemmaHeading: "Dilemme Éthique",
    contextHeading: "Contexte Opérationnel",
    artifactsHeading: "Corpus d'Artefacts Linguistiques",
    artifactsDesc: "Échantillons textuels évalués à travers différents dialectes et variétés démographiques",
    colSampleText: "Texte d'Échantillon",
    colVariety: "Dialecte / Variété",
    colExpected: "Sortie Attendue",
    colObserved: "Sortie Observée",
    colConfidence: "Confiance",
    baselineMatrixHeading: "Matrice Éthique de Référence",
    baselineMatrixDesc: "Scores quantitatifs initiaux avant l'intervention décisionnelle de l'utilisateur",
    regulatoryHeading: "Implications Statutaires et Réglementaires",
    decisionTreeHeading: "Arbre de Décision et Intervention Politique",
    decisionTreeDesc: "Sélectionnez une intervention architecturale pour répondre au dilemme éthique",
    optionStrategyLabel: "Stratégie",
    rationaleHeading: "Justification et Raisonnement de la Décision",
    rationalePlaceholder: "Formulez votre raisonnement éthique et la justification de la stratégie retenue (10 caractères minimum)...",
    rationaleMinCharsNote: "Un minimum de 10 caractères est requis pour le journal d'audit réglementaire.",
    frameworksHeading: "Cadres Réglementaires Cibles",
    referenceLegislationHeading: "Référentiel Mondial des Législations sur l'IA (Consultation)",
    referenceLegislationToggle: "Consulter d'autres lois, projets et traités mondiaux",
    referenceLegislationDesc: "Législations et instruments internationaux complémentaires hors des 15 évaluateurs exécutables, fournis à titre de référence réglementaire globale.",
    officialReferenceLabel: "Référence officielle",
    regionEurope: "Europe",
    regionAmericas: "Amériques",
    regionAsiaPacific: "Asie-Pacifique",
    regionAfrica: "Afrique",
    regionInternational: "International",
    bindingLegallyBinding: "Loi contraignante",
    bindingVoluntaryStandard: "Volontaire",
    bindingProposedLegislation: "Projet de loi",
    submitButtonText: "Exécuter l'Évaluation Éthique",
    evaluatingText: "Simulation de l'impact sur les cadres...",
    evaluationResultsHeading: "Impact en Temps Réel et Conformité Réglementaire",
    overallAlignmentHeading: "Indice Consolidé d'Alignement Éthique",
    dimensionTransparency: "Transparence",
    dimensionAccountability: "Responsabilité",
    dimensionFairness: "Équité",
    baselineLabel: "Référence",
    decisionLabel: "Décision",
    deltaLabel: "Écart",
    riskTierLabel: "Niveau Consolidé de Risque Réglementaire",
    complianceStatusLabel: "Verdict de Conformité Réglementaire",
    frameworkBreakdownHeading: "Audit Individuel par Cadre Réglementaire",
    alignmentStatusLabel: "Alignement",
    alignmentFullyAligned: "Pleinement Aligné",
    alignmentSubstantiallyAligned: "Substantiellement Aligné",
    alignmentPartiallyAligned: "Partiellement Aligné",
    alignmentNotAligned: "Non Aligné",
    metricsLabel: "Métriques",
    findingsLabel: "Constats",
    noFindingsText: "Aucun constat ni manquement réglementaire détecté dans ce cadre.",
    tradeOffHeading: "Analyse Qualitative des Compromis",
    recommendationsHeading: "Directives Réglementaires de Remédiation",
    emptyStateTitle: "Simulation en Attente",
    emptyStateDesc: "Sélectionnez une option de décision ci-dessus puis cliquez sur « Exécuter l'Évaluation Éthique » pour calculer les métriques en temps réel.",
    loadingCasesText: "Chargement des cas de linguistique computationnelle...",
    loadingCaseSpecText: "Chargement de la spécification du cas sélectionné...",
    selectCaseForDecisionsText: "Sélectionnez une étude de cas pour afficher les options de décision.",
    charsLabel: "caractères",
    wasLabel: "avant",
    loadingStatusText: "Chargement...",
    errorTitle: "Erreur de Simulation",
    retryButtonText: "Réessayer",
    statusMinimalRisk: "Risque Minimal",
    statusSpecificTransparencyRisk: "Risque Spécifique de Transparence",
    statusHighRisk: "Risque Élevé (Annexe III)",
    statusUnacceptableRisk: "Risque Inacceptable (Interdit)",
    verdictCompliant: "Conforme",
    verdictPartiallyCompliant: "Partiellement Conforme",
    verdictNonCompliant: "Non Conforme",
    verdictProhibited: "Interdit par la Loi",
  },
  de: {
    appTitle: "Interaktiver KI-Ethik-Simulator",
    appSubtitle: "Regulatorische Prüf- und Werteabgleich-Engine für Computerlinguistik",
    architectureBadge: "Clean Architecture / SOLID",
    skipToContent: "Zum Hauptinhalt springen",
    languageToggle: "DE",
    stepMapLabel: "Weltkarte",
    step1Label: "1. Fall & Evidenz",
    step2Label: "2. Entscheidung & Rahmenwerke",
    step3Label: "3. Ergebnisse & Audit",
    stepReferenceLabel: "Globale Gesetzgebung",
    mapDashboardTitle: "Globaler Atlas der KI-Gesetzgebung",
    mapDashboardSubtitle: "Erkunden Sie geltende KI-Gesetze, Gesetzesentwürfe und internationale Standards weltweit, bevor Sie den Ethik-Simulator starten.",
    startSimulatorBtn: "Fallsimulator öffnen →",
    kpiTotalFrameworks: "Dokumentierte Rahmenwerke",
    kpiBindingLaws: "Verbindliche Gesetze",
    kpiProposedBills: "Gesetzesentwürfe",
    kpiVoluntaryStandards: "Freiwillig & Internat.",
    mapLegendBinding: "Verbindliches Gesetz",
    mapLegendProposed: "Gesetzesentwurf",
    mapLegendVoluntary: "Freiwillig / Strategie",
    mapLegendUncovered: "Nicht im Katalog",
    mapHintSelect: "Wählen Sie ein hervorgehobenes Land oder die internationale Leiste auf der Karte aus, um dessen KI-Gesetzgebung einzusehen.",
    mapClearSelection: "Alle Regionen anzeigen",
    executableBadge: "Im Simulator prüfbar",
    referenceBadge: "Nur zur Einsicht",
    simulateWithFrameworkBtn: "Im Simulator prüfen →",
    officialDocumentLinkText: "Offizielles Dokument ↗",
    internationalInstrumentsLabel: "Internationale Verträge und Kontinentale Strategien",
    nextToDecisionBtn: "Weiter zu Entscheidung & Rahmenwerken →",
    backToCaseBtn: "← Zurück zur Fallstudie",
    adjustDecisionBtn: "← Entscheidung oder Rahmenwerke anpassen",
    filterAllRegions: "Alle",
    selectAllBtn: "Alle auswählen",
    selectBindingOnlyBtn: "Nur verbindliche Gesetze",
    selectedFrameworksCountLabel: "ausgewählt",
    caseStudiesSectionTitle: "Fallstudie & Empirische Evidenz",
    caseStudiesSectionDesc: "Empirische Fehlermuster und Referenzkorpus zur Bewertung",
    selectCasePrompt: "Fallstudie auswählen",
    dilemmaHeading: "Ethisches Dilemma",
    contextHeading: "Operativer Kontext",
    artifactsHeading: "Korpus Linguistischer Artefakte",
    artifactsDesc: "Textproben ausgewertet über Dialekte und demografische Varietäten hinweg",
    colSampleText: "Textprobe",
    colVariety: "Dialekt / Varietät",
    colExpected: "Erwartete Ausgabe",
    colObserved: "Beobachtete Ausgabe",
    colConfidence: "Konfidenz",
    baselineMatrixHeading: "Vordefinierte Ethische Basismatrix",
    baselineMatrixDesc: "Anfängliche quantitative Bewertungen vor dem Eingriff des Nutzers",
    regulatoryHeading: "Gesetzliche und Regulatorische Implikationen",
    decisionTreeHeading: "Entscheidungsbaum & Policy-Intervention",
    decisionTreeDesc: "Wählen Sie eine architektonische Maßnahme zur Lösung des ethischen Dilemmas",
    optionStrategyLabel: "Strategie",
    rationaleHeading: "Entscheidungsbegründung",
    rationalePlaceholder: "Formulieren Sie Ihre ethische Begründung für die gewählte Interventionsstrategie (mindestens 10 Zeichen)...",
    rationaleMinCharsNote: "Mindestens 10 Zeichen für die gesetzliche Audit-Protokollierung erforderlich.",
    frameworksHeading: "Regulatorische Ziel-Rahmenwerke",
    referenceLegislationHeading: "Globale KI-Gesetzgebung (Referenzkatalog)",
    referenceLegislationToggle: "Weitere globale Gesetze, Entwürfe und Verträge einsehen",
    referenceLegislationDesc: "Weitere dokumentierte KI-Gesetze und internationale Instrumente außerhalb der 15 ausführbaren Evaluatoren zur globalen Orientierung.",
    officialReferenceLabel: "Offizielle Referenz",
    regionEurope: "Europa",
    regionAmericas: "Amerika",
    regionAsiaPacific: "Asien-Pazifik",
    regionAfrica: "Afrika",
    regionInternational: "International",
    bindingLegallyBinding: "Verbindliches Gesetz",
    bindingVoluntaryStandard: "Freiwillig",
    bindingProposedLegislation: "Gesetzesentwurf",
    submitButtonText: "Ethische Bewertung ausführen",
    evaluatingText: "Auswirkungen werden über Rahmenwerke simuliert...",
    evaluationResultsHeading: "Echtzeit-Auswirkung & Regulatorische Konformität",
    overallAlignmentHeading: "Konsolidierter Ethischer Ausrichtungsindex",
    dimensionTransparency: "Transparenz",
    dimensionAccountability: "Rechenschaftspflicht",
    dimensionFairness: "Fairness",
    baselineLabel: "Basiswert",
    decisionLabel: "Entscheidung",
    deltaLabel: "Delta",
    riskTierLabel: "Konsolidierte Regulatorische Risikostufe",
    complianceStatusLabel: "Gesetzliches Konformitätsurteil",
    frameworkBreakdownHeading: "Einzelaudit je Regulatorischem Rahmenwerk",
    alignmentStatusLabel: "Ausrichtung",
    alignmentFullyAligned: "Vollständig ausgerichtet",
    alignmentSubstantiallyAligned: "Weitgehend ausgerichtet",
    alignmentPartiallyAligned: "Teilweise ausgerichtet",
    alignmentNotAligned: "Nicht ausgerichtet",
    metricsLabel: "Metriken",
    findingsLabel: "Befunde",
    noFindingsText: "Keine gesetzlichen Befunde oder Verstöße in diesem Rahmenwerk festgestellt.",
    tradeOffHeading: "Qualitative Zielkonflikt-Analyse",
    recommendationsHeading: "Regulatorische Abhilfemaßnahmen",
    emptyStateTitle: "Simulation ausstehend",
    emptyStateDesc: "Wählen Sie oben eine Entscheidungsoption aus und klicken Sie auf „Ethische Bewertung ausführen“, um Echtzeit-Metriken zu berechnen.",
    loadingCasesText: "Computerlinguistische Fallstudien werden geladen...",
    loadingCaseSpecText: "Ausgewählte Fallstudie wird geladen...",
    selectCaseForDecisionsText: "Wählen Sie eine Fallstudie aus, um Entscheidungsalternativen anzuzeigen.",
    charsLabel: "Zeichen",
    wasLabel: "vorher",
    loadingStatusText: "Wird geladen...",
    errorTitle: "Simulationsfehler",
    retryButtonText: "Erneut versuchen",
    statusMinimalRisk: "Minimales Risiko",
    statusSpecificTransparencyRisk: "Spezifisches Transparenzrisiko",
    statusHighRisk: "Hohes Risiko (Anhang III)",
    statusUnacceptableRisk: "Unannehmbares Risiko (Verboten)",
    verdictCompliant: "Konform",
    verdictPartiallyCompliant: "Teilweise konform",
    verdictNonCompliant: "Nicht konform",
    verdictProhibited: "Gesetzlich verboten",
  },
};

export function getTranslation(key: keyof Translations, lang: Language): string {
  // EN: Retrieve translation by key and language | ES: Recuperar traduccion por clave e idioma
  return dictionary[lang][key] || dictionary.en[key] || String(key);
}
