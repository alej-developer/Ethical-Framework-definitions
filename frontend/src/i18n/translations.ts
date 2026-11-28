/** EN: Centralized internationalization dictionary providing formal English, Spanish, French, and German translations. | ES: Diccionario de internacionalización centralizado con traducciones formales en inglés, español, francés y alemán. */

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
    mapLegendUncovered: "Not in catalog",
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
    appTitle: "Simulador interactivo de ética en IA",
    appSubtitle: "Motor de cumplimiento estatutario y alineación de valores para lingüística computacional",
    architectureBadge: "Arquitectura limpia / SOLID",
    skipToContent: "Saltar al contenido principal",
    languageToggle: "ES",
    stepMapLabel: "Mapa mundial",
    step1Label: "1. Caso y evidencia",
    step2Label: "2. Decisión y marcos",
    step3Label: "3. Resultados y auditoría",
    stepReferenceLabel: "Legislación global",
    mapDashboardTitle: "Atlas global de legislación en IA",
    mapDashboardSubtitle: "Explore leyes vigentes, proyectos de ley y estándares internacionales en todo el mundo antes de iniciar el simulador ético.",
    startSimulatorBtn: "Iniciar simulador de casos →",
    kpiTotalFrameworks: "Marcos documentados",
    kpiBindingLaws: "Leyes vinculantes",
    kpiProposedBills: "Proyectos de ley",
    kpiVoluntaryStandards: "Voluntarios e internac.",
    mapLegendBinding: "Ley vinculante",
    mapLegendProposed: "Proyecto de ley",
    mapLegendVoluntary: "Voluntario / estrategia",
    mapLegendUncovered: "Sin catálogo",
    mapHintSelect: "Seleccione cualquier país resaltado o la franja internacional en el mapa para consultar su legislación de IA.",
    mapClearSelection: "Ver todos los territorios",
    executableBadge: "Evaluable en simulador",
    referenceBadge: "Solo consulta",
    simulateWithFrameworkBtn: "Evaluar en simulador →",
    officialDocumentLinkText: "Documento oficial ↗",
    internationalInstrumentsLabel: "Tratados internacionales y estrategias continentales",
    nextToDecisionBtn: "Continuar a decisión y marcos →",
    backToCaseBtn: "← Volver al caso",
    adjustDecisionBtn: "← Ajustar decisión o marcos",
    filterAllRegions: "Todos",
    selectAllBtn: "Seleccionar todos",
    selectBindingOnlyBtn: "Solo leyes vinculantes",
    selectedFrameworksCountLabel: "seleccionados",
    caseStudiesSectionTitle: "Caso de estudio y evidencia empírica",
    caseStudiesSectionDesc: "Modos de fallo empíricos y corpus de evaluación de referencia",
    selectCasePrompt: "Seleccionar caso de estudio",
    dilemmaHeading: "Dilema ético",
    contextHeading: "Contexto operativo",
    artifactsHeading: "Corpus de artefactos lingüísticos",
    artifactsDesc: "Muestras textuales evaluadas a través de dialectos y variedades demográficas",
    colSampleText: "Texto de muestra",
    colVariety: "Dialecto / variedad",
    colExpected: "Salida esperada",
    colObserved: "Salida observada",
    colConfidence: "Confianza",
    baselineMatrixHeading: "Matriz ética base predefinida",
    baselineMatrixDesc: "Puntuaciones cuantitativas iniciales previas a la intervención del usuario",
    regulatoryHeading: "Implicaciones estatutarias y regulatorias",
    decisionTreeHeading: "Árbol de decisión e intervención de políticas",
    decisionTreeDesc: "Seleccione una intervención arquitectónica para abordar el dilema ético",
    optionStrategyLabel: "Estrategia",
    rationaleHeading: "Justificación y razonamiento de la decisión",
    rationalePlaceholder: "Articule su razonamiento ético y justificación para la estrategia elegida (mínimo 10 caracteres)...",
    rationaleMinCharsNote: "Se requieren al menos 10 caracteres para el registro de auditoría estatutaria.",
    frameworksHeading: "Marcos regulatorios objetivo",
    referenceLegislationHeading: "Legislación global de IA (solo consulta)",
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
    submitButtonText: "Ejecutar evaluación ética",
    evaluatingText: "Simulando impacto a través de los marcos...",
    evaluationResultsHeading: "Impacto en tiempo real y cumplimiento estatutario",
    overallAlignmentHeading: "Índice consolidado de alineación ética",
    dimensionTransparency: "Transparencia",
    dimensionAccountability: "Rendición de cuentas",
    dimensionFairness: "Equidad",
    baselineLabel: "Base",
    decisionLabel: "Decisión",
    deltaLabel: "Delta",
    riskTierLabel: "Nivel consolidado de riesgo regulatorio",
    complianceStatusLabel: "Veredicto de cumplimiento estatutario",
    frameworkBreakdownHeading: "Auditoría individual por marco regulatorio",
    alignmentStatusLabel: "Alineación",
    alignmentFullyAligned: "Totalmente alineado",
    alignmentSubstantiallyAligned: "Sustancialmente alineado",
    alignmentPartiallyAligned: "Parcialmente alineado",
    alignmentNotAligned: "No alineado",
    metricsLabel: "Métricas",
    findingsLabel: "Hallazgos",
    noFindingsText: "No se detectaron hallazgos ni incumplimientos bajo este marco.",
    tradeOffHeading: "Análisis cualitativo de compensaciones",
    recommendationsHeading: "Directivas estatutarias de subsanación",
    emptyStateTitle: "Simulación pendiente",
    emptyStateDesc: "Seleccione una alternativa de decisión del árbol superior y haga clic en «Ejecutar evaluación ética» para calcular las métricas estatutarias en tiempo real.",
    loadingCasesText: "Cargando casos de lingüística computacional...",
    loadingCaseSpecText: "Cargando especificación del caso seleccionado...",
    selectCaseForDecisionsText: "Seleccione un caso de estudio para mostrar alternativas de decisión.",
    charsLabel: "caracteres",
    wasLabel: "antes",
    loadingStatusText: "Cargando...",
    errorTitle: "Error de simulación",
    retryButtonText: "Reintentar",
    statusMinimalRisk: "Riesgo mínimo",
    statusSpecificTransparencyRisk: "Riesgo específico de transparencia",
    statusHighRisk: "Alto riesgo (Anexo III)",
    statusUnacceptableRisk: "Riesgo inaceptable (prohibido)",
    verdictCompliant: "Cumple",
    verdictPartiallyCompliant: "Cumplimiento parcial",
    verdictNonCompliant: "No cumple",
    verdictProhibited: "Prohibido por ley",
  },
  fr: {
    appTitle: "Simulateur interactif d’éthique de l’IA",
    appSubtitle: "Moteur de conformité réglementaire et d’alignement des valeurs en linguistique computationnelle",
    architectureBadge: "Architecture propre / SOLID",
    skipToContent: "Aller au contenu principal",
    languageToggle: "FR",
    stepMapLabel: "Carte mondiale",
    step1Label: "1. Cas et preuves",
    step2Label: "2. Décision et cadres",
    step3Label: "3. Résultats et audit",
    stepReferenceLabel: "Législation mondiale",
    mapDashboardTitle: "Atlas mondial de la législation sur l’IA",
    mapDashboardSubtitle: "Explorez les lois en vigueur, projets de loi et normes internationales dans le monde avant de lancer le simulateur éthique.",
    startSimulatorBtn: "Ouvrir le simulateur de cas →",
    kpiTotalFrameworks: "Cadres documentés",
    kpiBindingLaws: "Lois contraignantes",
    kpiProposedBills: "Projets de loi",
    kpiVoluntaryStandards: "Volontaires et internat.",
    mapLegendBinding: "Loi contraignante",
    mapLegendProposed: "Projet de loi",
    mapLegendVoluntary: "Volontaire / stratégie",
    mapLegendUncovered: "Hors catalogue",
    mapHintSelect: "Sélectionnez un pays mis en évidence ou la bande internationale sur la carte pour consulter sa législation sur l’IA.",
    mapClearSelection: "Afficher tous les territoires",
    executableBadge: "Évaluable dans le simulateur",
    referenceBadge: "Consultation uniquement",
    simulateWithFrameworkBtn: "Évaluer dans le simulateur →",
    officialDocumentLinkText: "Document officiel ↗",
    internationalInstrumentsLabel: "Traités internationaux et stratégies continentales",
    nextToDecisionBtn: "Poursuivre vers décision et cadres →",
    backToCaseBtn: "← Retour à l’étude de cas",
    adjustDecisionBtn: "← Ajuster la décision ou les cadres",
    filterAllRegions: "Tous",
    selectAllBtn: "Tout sélectionner",
    selectBindingOnlyBtn: "Lois contraignantes uniquement",
    selectedFrameworksCountLabel: "sélectionnés",
    caseStudiesSectionTitle: "Étude de cas et preuves empiriques",
    caseStudiesSectionDesc: "Modes de défaillance empiriques et corpus d’évaluation de référence",
    selectCasePrompt: "Sélectionner une étude de cas",
    dilemmaHeading: "Dilemme éthique",
    contextHeading: "Contexte opérationnel",
    artifactsHeading: "Corpus d’artefacts linguistiques",
    artifactsDesc: "Échantillons textuels évalués à travers différents dialectes et variétés démographiques",
    colSampleText: "Texte d’échantillon",
    colVariety: "Dialecte / variété",
    colExpected: "Sortie attendue",
    colObserved: "Sortie observée",
    colConfidence: "Confiance",
    baselineMatrixHeading: "Matrice éthique de référence",
    baselineMatrixDesc: "Scores quantitatifs initiaux avant l’intervention décisionnelle de l’utilisateur",
    regulatoryHeading: "Implications statutaires et réglementaires",
    decisionTreeHeading: "Arbre de décision et intervention politique",
    decisionTreeDesc: "Sélectionnez une intervention architecturale pour répondre au dilemme éthique",
    optionStrategyLabel: "Stratégie",
    rationaleHeading: "Justification et raisonnement de la décision",
    rationalePlaceholder: "Formulez votre raisonnement éthique et la justification de la stratégie retenue (10 caractères minimum)...",
    rationaleMinCharsNote: "Un minimum de 10 caractères est requis pour le journal d’audit réglementaire.",
    frameworksHeading: "Cadres réglementaires cibles",
    referenceLegislationHeading: "Référentiel mondial des législations sur l’IA (consultation)",
    referenceLegislationToggle: "Consulter d’autres lois, projets et traités mondiaux",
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
    submitButtonText: "Exécuter l’évaluation éthique",
    evaluatingText: "Simulation de l’impact sur les cadres...",
    evaluationResultsHeading: "Impact en temps réel et conformité réglementaire",
    overallAlignmentHeading: "Indice consolidé d’alignement éthique",
    dimensionTransparency: "Transparence",
    dimensionAccountability: "Responsabilité",
    dimensionFairness: "Équité",
    baselineLabel: "Référence",
    decisionLabel: "Décision",
    deltaLabel: "Écart",
    riskTierLabel: "Niveau consolidé de risque réglementaire",
    complianceStatusLabel: "Verdict de conformité réglementaire",
    frameworkBreakdownHeading: "Audit individuel par cadre réglementaire",
    alignmentStatusLabel: "Alignement",
    alignmentFullyAligned: "Pleinement aligné",
    alignmentSubstantiallyAligned: "Substantiellement aligné",
    alignmentPartiallyAligned: "Partiellement aligné",
    alignmentNotAligned: "Non aligné",
    metricsLabel: "Métriques",
    findingsLabel: "Constats",
    noFindingsText: "Aucun constat ni manquement réglementaire détecté dans ce cadre.",
    tradeOffHeading: "Analyse qualitative des compromis",
    recommendationsHeading: "Directives réglementaires de remédiation",
    emptyStateTitle: "Simulation en attente",
    emptyStateDesc: "Sélectionnez une option de décision ci-dessus puis cliquez sur « Exécuter l’évaluation éthique » pour calculer les métriques en temps réel.",
    loadingCasesText: "Chargement des cas de linguistique computationnelle...",
    loadingCaseSpecText: "Chargement de la spécification du cas sélectionné...",
    selectCaseForDecisionsText: "Sélectionnez une étude de cas pour afficher les options de décision.",
    charsLabel: "caractères",
    wasLabel: "avant",
    loadingStatusText: "Chargement...",
    errorTitle: "Erreur de simulation",
    retryButtonText: "Réessayer",
    statusMinimalRisk: "Risque minimal",
    statusSpecificTransparencyRisk: "Risque spécifique de transparence",
    statusHighRisk: "Risque élevé (Annexe III)",
    statusUnacceptableRisk: "Risque inacceptable (interdit)",
    verdictCompliant: "Conforme",
    verdictPartiallyCompliant: "Partiellement conforme",
    verdictNonCompliant: "Non conforme",
    verdictProhibited: "Interdit par la loi",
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
    kpiVoluntaryStandards: "Freiwillig & internat.",
    mapLegendBinding: "Verbindliches Gesetz",
    mapLegendProposed: "Gesetzesentwurf",
    mapLegendVoluntary: "Freiwillig / Strategie",
    mapLegendUncovered: "Nicht im Katalog",
    mapHintSelect: "Wählen Sie ein hervorgehobenes Land oder die internationale Leiste auf der Karte aus, um die jeweilige KI-Gesetzgebung einzusehen.",
    mapClearSelection: "Alle Gebiete anzeigen",
    executableBadge: "Im Simulator prüfbar",
    referenceBadge: "Nur zur Einsicht",
    simulateWithFrameworkBtn: "Im Simulator prüfen →",
    officialDocumentLinkText: "Offizielles Dokument ↗",
    internationalInstrumentsLabel: "Internationale Verträge und kontinentale Strategien",
    nextToDecisionBtn: "Weiter zu Entscheidung & Rahmenwerken →",
    backToCaseBtn: "← Zurück zur Fallstudie",
    adjustDecisionBtn: "← Entscheidung oder Rahmenwerke anpassen",
    filterAllRegions: "Alle",
    selectAllBtn: "Alle auswählen",
    selectBindingOnlyBtn: "Nur verbindliche Gesetze",
    selectedFrameworksCountLabel: "ausgewählt",
    caseStudiesSectionTitle: "Fallstudie & empirische Evidenz",
    caseStudiesSectionDesc: "Empirische Fehlermuster und Referenzkorpus zur Bewertung",
    selectCasePrompt: "Fallstudie auswählen",
    dilemmaHeading: "Ethisches Dilemma",
    contextHeading: "Operativer Kontext",
    artifactsHeading: "Korpus linguistischer Artefakte",
    artifactsDesc: "Textproben ausgewertet über Dialekte und demografische Varietäten hinweg",
    colSampleText: "Textprobe",
    colVariety: "Dialekt / Varietät",
    colExpected: "Erwartete Ausgabe",
    colObserved: "Beobachtete Ausgabe",
    colConfidence: "Konfidenz",
    baselineMatrixHeading: "Vordefinierte ethische Basismatrix",
    baselineMatrixDesc: "Anfängliche quantitative Bewertungen vor der Entscheidungsintervention",
    regulatoryHeading: "Gesetzliche und regulatorische Implikationen",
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
    evaluationResultsHeading: "Echtzeit-Auswirkung & regulatorische Konformität",
    overallAlignmentHeading: "Konsolidierter ethischer Ausrichtungsindex",
    dimensionTransparency: "Transparenz",
    dimensionAccountability: "Rechenschaftspflicht",
    dimensionFairness: "Fairness",
    baselineLabel: "Basiswert",
    decisionLabel: "Entscheidung",
    deltaLabel: "Delta",
    riskTierLabel: "Konsolidierte regulatorische Risikostufe",
    complianceStatusLabel: "Gesetzliches Konformitätsurteil",
    frameworkBreakdownHeading: "Einzelaudit je regulatorischem Rahmenwerk",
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
    statusUnacceptableRisk: "Unannehmbares Risiko (verboten)",
    verdictCompliant: "Konform",
    verdictPartiallyCompliant: "Teilweise konform",
    verdictNonCompliant: "Nicht konform",
    verdictProhibited: "Gesetzlich verboten",
  },
};

export function getTranslation(key: keyof Translations, lang: Language): string {
  // EN: Retrieve translation by key and language | ES: Recuperar traducción por clave e idioma
  return dictionary[lang][key] || dictionary.en[key] || String(key);
}
