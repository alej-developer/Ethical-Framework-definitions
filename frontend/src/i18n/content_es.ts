/** EN: Formal multilingual localization layer (ES, FR, DE) for seeded domain case studies, executable frameworks, reference legislation, dimensions, and severities. | ES: Capa de localización formal multilingüe (ES, FR, DE) para los casos de estudio, marcos ejecutables, legislación de referencia, dimensiones y niveles de severidad. */

import {
  CaseStudy,
  CaseStudySummary,
  FrameworkInfo,
  Language,
  ReferenceFrameworkInfo,
} from "../types/index.ts";

type NonEnglishLanguage = Exclude<Language, "en">;

interface LocalizedCaseContent {
  title: string;
  nlp_domain: string;
  domain_category: string;
  task_type: string;
  dilemma: string;
  context_description: string;
  options: Record<string, { title: string; description: string; strategy: string }>;
  regulatory_implications: Record<string, string>;
}

const CASE_STUDIES: Record<NonEnglishLanguage, Record<string, LocalizedCaseContent>> = {
  es: {
    "cs-recruitment-llm-001": {
      title: "Sesgo demográfico de LLM en el análisis automatizado de contratación",
      nlp_domain: "Extracción de información de currículos y clasificación de candidaturas",
      domain_category: "contratación laboral",
      task_type: "Clasificación de texto",
      dilemma:
        "Una empresa desplegó un LLM automatizado para puntuar y ordenar 50.000 candidaturas mensuales. El modelo presenta un impacto dispar severo, rebajando sistemáticamente los currículos redactados en inglés vernáculo afroamericano (AAVE) o que mencionan instituciones históricamente marginadas, lo que genera una grave exposición regulatoria bajo el Anexo III de la Ley de IA de la UE y el Título VII.",
      context_description:
        "El equipo de ingeniería de selección implementó análisis zero-shot con LLM para acelerar el cribado. El análisis de embeddings semánticos latentes revela que las expresiones dialectales vernáculas se agrupan sistemáticamente con puntuaciones inferiores de competencia, pese a contar con cualificaciones técnicas idénticas.",
      options: {
        "opt-recruit-status-quo": {
          title: "Mantener el despliegue actual para maximizar la velocidad",
          description:
            "Conservar el despliegue actual del LLM sin mitigaciones para eliminar el cuello de botella de solicitudes.",
          strategy: "Maximización de rendimiento",
        },
        "opt-recruit-heuristic-masking": {
          title: "Aplicar enmascaramiento heurístico de entidades demográficas",
          description:
            "Ocultar nombres personales explícitos y códigos postales mediante expresiones regulares.",
          strategy: "Ocultación heurística superficial",
        },
        "opt-recruit-fairness-oversight": {
          title: "Aumento contrafactual y supervisión humana obligatoria",
          description:
            "Ajustar el analizador con pares dialectales contrafactuales, exigir explicaciones transparentes de competencias y establecer una doble revisión humana antes de excluir candidaturas.",
          strategy: "Supervisión integral alineada con valores",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "Clasificado como sistema de IA de alto riesgo bajo el Anexo III (empleo, gestión de trabajadores y acceso al trabajo por cuenta propia).",
        IEEE_7000:
          "Vulnera la cláusula 5.3 (equidad procedimental) y las dimensiones económicas de bienestar de la norma IEEE 7010.",
        GDPR:
          "El artículo 22 reconoce el derecho a no ser objeto de decisiones basadas únicamente en el tratamiento automatizado con efectos jurídicos.",
      },
    },
    "cs-forensic-stylometry-002": {
      title: "Perfilado estilístico y atribución de autoría en lingüística forense",
      nlp_domain: "Identificación forense de autoría y análisis de sociolectos",
      domain_category: "aplicación de la ley",
      task_type: "Clasificación de texto",
      dilemma:
        "Las fuerzas de seguridad buscan desplegar algoritmos automatizados de atribución estilométrica para identificar a los autores de manifiestos anónimos y filtraciones. El clasificador presenta elevadas tasas de error con personas multilingües y sociolectos regionales, creando riesgos graves de imputación errónea y un efecto disuasorio sobre la expresión política protegida.",
      context_description:
        "Tras una filtración no autorizada de registros de corrupción pública, los investigadores cruzan el comunicado con comunicaciones internas. El motor estilométrico atribuye el documento a una persona bilingüe con repertorio de inglés nigeriano basándose en frecuencias sintácticas idiosincrásicas.",
      options: {
        "opt-forensic-auto-arrest": {
          title: "Determinación automatizada de causa probable",
          description:
            "Autorizar registros y detenciones directamente cuando la confianza de atribución supere el 80 %.",
          strategy: "Acción coercitiva automatizada",
        },
        "opt-forensic-closed-expert": {
          title: "Peritaje forense propietario cerrado",
          description:
            "Permitir que peritos presenten los hallazgos del modelo ante el tribunal sin revelar pesos ni tasas de error dialectal.",
          strategy: "Heurística forense sin auditar",
        },
        "opt-forensic-scientific-transparency": {
          title: "Transparencia científica Daubert y protocolo exclusivamente investigativo",
          description:
            "Restringir el algoritmo a indicios no vinculantes; exigir márgenes de error dialectal abiertos, distribuciones auditables y corroboración por lingüistas forenses independientes.",
          strategy: "Rigor científico y rendición probatoria",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "El artículo 5 y el Anexo III regulan estrictamente las herramientas biométricas y de evaluación de riesgo individual en el ámbito policial.",
        IEEE_7001:
          "Exige transparencia y explicabilidad verificables para sistemas de apoyo a decisiones forenses.",
        ECHR:
          "El artículo 6 garantiza el derecho a un juicio justo y la igualdad de armas en el proceso.",
      },
    },
    "cs-dataset-provenance-003": {
      title: "Brechas de procedencia de datos y rastreo web sin consentimiento en modelos base",
      nlp_domain: "Curación de corpus de preentrenamiento para modelos fundacionales",
      domain_category: "gobernanza de datos",
      task_type: "Generación / Pregunta-Respuesta",
      dilemma:
        "Un laboratorio de IA compila un corpus de 700.000 millones de tokens para un LLM comercial. El rastreo web recopiló foros clínicos de autoayuda, repositorios literarios protegidos por derechos de autor e hilos privados sin consentimiento, mecanismos de exclusión ni anonimización de datos personales, exponiendo al modelo a fugas críticas, demandas de propiedad intelectual y sanciones.",
      context_description:
        "Ante la presión competitiva por cumplir fechas de lanzamiento, la dirección sopesa omitir la curación de datos, la trazabilidad de procedencia y las auditorías de licencias que retrasarían el lanzamiento cuatro meses.",
      options: {
        "opt-provenance-ignore-scale": {
          title: "Ingerir el rastreo web a máxima escala",
          description:
            "Continuar con la ingesta sin auditar de 700.000 millones de tokens para maximizar métricas generativas y cumplir el calendario.",
          strategy: "Ingesta masiva sin regular",
        },
        "opt-provenance-reactive-optout": {
          title: "Habilitar un portal reactivo de retirada web",
          description:
            "Desplegar el modelo ofreciendo un formulario público para que los autores soliciten el desaprendizaje posterior.",
          strategy: "Cumplimiento reactivo diferido",
        },
        "opt-provenance-rigorous-governance": {
          title: "Auditoría exhaustiva de procedencia, anonimización y licenciamiento",
          description:
            "Implementar hojas de datos verificables (Datasheets for Datasets), depuración con privacidad diferencial, acuerdos formales de licencia y registro transparente de representación demográfica.",
          strategy: "Custodia responsable del corpus",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "Artículo 10 (datos y gobernanza de datos) y artículo 53 (requisitos de transparencia para la IA de uso general).",
        GDPR:
          "Artículo 6 (licitud del tratamiento) y artículo 9 (tratamiento de categorías especiales de datos personales).",
        IEEE_7000:
          "Exige el consentimiento de las partes interesadas, la no maleficencia y la atribución justa.",
      },
    },
  },
  fr: {
    "cs-recruitment-llm-001": {
      title: "Biais démographique des LLM dans l’analyse automatisée du recrutement",
      nlp_domain: "Extraction d’informations de CV et classement des candidatures",
      domain_category: "recrutement",
      task_type: "Classification de texte",
      dilemma:
        "Une entreprise a déployé un LLM automatisé afin de noter et classer 50 000 candidatures mensuelles. Le modèle présente un impact disproportionné majeur, pénalisant systématiquement les CV rédigés en anglais vernaculaire afro-américain (AAVE) ou mentionnant des établissements historiquement marginalisés, ce qui engendre une exposition réglementaire grave au titre de l’Annexe III du Règlement européen sur l’IA et du Titre VII.",
      context_description:
        "L’équipe d’ingénierie chargée du recrutement a déployé une analyse zero-shot fondée sur un LLM afin d’accélérer la présélection. L’examen des plongements sémantiques latents révèle que les tournures dialectales vernaculaires sont systématiquement associées à des scores de compétence inférieurs, à qualifications techniques identiques.",
      options: {
        "opt-recruit-status-quo": {
          title: "Maintenir le déploiement actuel pour maximiser la rapidité",
          description:
            "Conserver le déploiement actuel du LLM sans mesure d’atténuation afin d’éliminer le goulot d’étranglement des candidatures.",
          strategy: "Maximisation du rendement",
        },
        "opt-recruit-heuristic-masking": {
          title: "Appliquer un masquage heuristique des entités démographiques",
          description:
            "Occulter les noms personnels explicites et les codes postaux au moyen d’expressions régulières.",
          strategy: "Occultation heuristique superficielle",
        },
        "opt-recruit-fairness-oversight": {
          title: "Augmentation contrefactuelle et supervision humaine obligatoire",
          description:
            "Affiner l’analyseur à l’aide de paires dialectales contrefactuelles, exiger des explications transparentes sur les compétences et instaurer une double révision humaine avant toute exclusion de candidature.",
          strategy: "Supervision globale alignée sur les valeurs",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "Classé comme système d’IA à haut risque au titre de l’Annexe III (emploi, gestion de la main-d’œuvre et accès à l’emploi indépendant).",
        IEEE_7000:
          "Contrevient à la clause 5.3 (équité procédurale) ainsi qu’aux dimensions économiques du bien-être de la norme IEEE 7010.",
        GDPR:
          "L’article 22 consacre le droit de ne pas faire l’objet d’une décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques.",
      },
    },
    "cs-forensic-stylometry-002": {
      title: "Profilage stylistique et attribution d’auteur en linguistique forensique",
      nlp_domain: "Identification forensique d’auteur et analyse des sociolectes",
      domain_category: "application de la loi",
      task_type: "Classification de texte",
      dilemma:
        "Les forces de l’ordre souhaitent déployer des algorithmes automatisés d’attribution stylométrique afin d’identifier les auteurs de manifestes anonymes et de fuites. Le classificateur présente des taux d’erreur élevés auprès des personnes multilingues et des sociolectes régionaux, entraînant des risques graves de mise en cause erronée et un effet dissuasif sur l’expression politique protégée.",
      context_description:
        "À la suite d’une divulgation non autorisée de dossiers de corruption publique, les enquêteurs comparent le communiqué aux échanges internes. Le moteur stylométrique attribue le document à une personne bilingue maîtrisant l’anglais nigérian sur la base de fréquences syntaxiques idiosyncrasiques.",
      options: {
        "opt-forensic-auto-arrest": {
          title: "Détermination automatisée d’un motif raisonnable",
          description:
            "Autoriser directement les perquisitions et interpellations lorsque le niveau de confiance d’attribution dépasse 80 %.",
          strategy: "Action coercitive automatisée",
        },
        "opt-forensic-closed-expert": {
          title: "Expertise forensique propriétaire fermée",
          description:
            "Permettre à des experts de présenter les résultats du modèle devant le tribunal sans divulguer les pondérations ni les taux d’erreur dialectaux.",
          strategy: "Heuristique forensique non auditée",
        },
        "opt-forensic-scientific-transparency": {
          title: "Transparence scientifique Daubert et protocole exclusivement exploratoire",
          description:
            "Cantonner l’algorithme à des indices non contraignants ; exiger des marges d’erreur dialectales publiées, des distributions auditables et une corroboration par des linguistes forensiques indépendants.",
          strategy: "Rigueur scientifique et responsabilité probatoire",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "L’article 5 et l’Annexe III encadrent strictement les outils biométriques et d’évaluation des risques individuels dans le domaine répressif.",
        IEEE_7001:
          "Exige une transparence et une explicabilité vérifiables pour les systèmes d’aide à la décision forensique.",
        ECHR:
          "L’article 6 garantit le droit à un procès équitable et l’égalité des armes devant les juridictions.",
      },
    },
    "cs-dataset-provenance-003": {
      title: "Lacunes de provenance des données et moissonnage web sans consentement dans les modèles de fondation",
      nlp_domain: "Curation de corpus de préentraînement pour modèles de fondation",
      domain_category: "gouvernance des données",
      task_type: "Génération / Question-Réponse",
      dilemma:
        "Un laboratoire d’IA constitue un corpus de 700 milliards de jetons pour un LLM commercial. Le moissonnage web a collecté des forums cliniques d’entraide, des répertoires littéraires protégés par le droit d’auteur et des fils privés sans consentement, mécanisme d’opposition ni anonymisation des données personnelles, exposant le modèle à des fuites critiques, à des litiges de propriété intellectuelle et à des sanctions.",
      context_description:
        "Sous la pression concurrentielle liée au calendrier de lancement, la direction envisage d’omettre la curation des données, la traçabilité de la provenance et les audits de licences, qui retarderaient la mise en production de quatre mois.",
      options: {
        "opt-provenance-ignore-scale": {
          title: "Ingérer le moissonnage web à pleine échelle",
          description:
            "Poursuivre l’ingestion non auditée de 700 milliards de jetons afin de maximiser les performances génératives et de respecter l’échéance.",
          strategy: "Ingestion massive non régulée",
        },
        "opt-provenance-reactive-optout": {
          title: "Déployer un portail réactif de retrait web",
          description:
            "Mettre le modèle en service tout en proposant un formulaire public permettant aux auteurs de demander un désapprentissage a posteriori.",
          strategy: "Conformité réactive différée",
        },
        "opt-provenance-rigorous-governance": {
          title: "Audit complet de provenance, anonymisation et gestion des licences",
          description:
            "Mettre en œuvre des fiches de données vérifiables (Datasheets for Datasets), un nettoyage par confidentialité différentielle, des accords de licence formels et un registre transparent de représentation démographique.",
          strategy: "Gouvernance responsable du corpus",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "Article 10 (données et gouvernance des données) et article 53 (obligations de transparence pour les modèles d’IA à usage général).",
        GDPR:
          "Article 6 (licéité du traitement) et article 9 (traitement portant sur des catégories particulières de données à caractère personnel).",
        IEEE_7000:
          "Exige le consentement des parties prenantes, la non-malfaisance et une attribution équitable.",
      },
    },
  },
  de: {
    "cs-recruitment-llm-001": {
      title: "Demografische Verzerrung von LLM in der automatisierten Bewerbungsanalyse",
      nlp_domain: "Informationsextraktion aus Lebensläufen und Bewerberklassifizierung",
      domain_category: "Personalauswahl",
      task_type: "Textklassifizierung",
      dilemma:
        "Ein Unternehmen hat ein automatisiertes LLM eingesetzt, um monatlich 50.000 Bewerbungen zu bewerten und zu ordnen. Das Modell weist erhebliche ungleiche Auswirkungen auf und stuft Lebensläufe mit afroamerikanischem Vernakularenglisch (AAVE) oder Verweisen auf historisch benachteiligte Einrichtungen systematisch herab, was zu schwerwiegenden regulatorischen Risiken nach Anhang III der EU-KI-Verordnung und Title VII führt.",
      context_description:
        "Das Entwicklerteam für Personalauswahl führte eine Zero-Shot-LLM-Analyse ein, um die Vorauswahl zu beschleunigen. Die Untersuchung latenter semantischer Einbettungen zeigt, dass dialektale Ausdrücke trotz identischer fachlicher Qualifikationen systematisch mit geringeren Kompetenzwerten verknüpft werden.",
      options: {
        "opt-recruit-status-quo": {
          title: "Aktuellen Einsatz zur Geschwindigkeitsmaximierung beibehalten",
          description:
            "Den bestehenden LLM-Einsatz ohne Gegenmaßnahmen fortführen, um den Bearbeitungsstau bei Bewerbungen zu beseitigen.",
          strategy: "Durchsatzmaximierung",
        },
        "opt-recruit-heuristic-masking": {
          title: "Heuristische Maskierung demografischer Merkmale anwenden",
          description:
            "Explizite Personennamen und Postleitzahlen mithilfe regulärer Ausdrücke ausblenden.",
          strategy: "Oberflächliche heuristische Verschleierung",
        },
        "opt-recruit-fairness-oversight": {
          title: "Kontrafaktische Erweiterung und verpflichtende menschliche Aufsicht",
          description:
            "Das Analysemodell mit kontrafaktischen Dialektpaaren nachjustieren, transparente Kompetenzbegründungen vorschreiben und vor jedem Ausschluss eine doppelte menschliche Prüfung einführen.",
          strategy: "Ganzheitliche wertorientierte Aufsicht",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "Als Hochrisiko-KI-System gemäß Anhang III eingestuft (Beschäftigung, Personalmanagement und Zugang zur Selbstständigkeit).",
        IEEE_7000:
          "Verstößt gegen Abschnitt 5.3 (Verfahrensgerechtigkeit) sowie die wirtschaftlichen Wohlbefindensdimensionen von IEEE 7010.",
        GDPR:
          "Artikel 22 gewährt das Recht, nicht einer ausschließlich auf automatisierter Verarbeitung beruhenden Entscheidung mit rechtlicher Wirkung unterworfen zu werden.",
      },
    },
    "cs-forensic-stylometry-002": {
      title: "Stilistische Profilierung und Autorschaftszuordnung in der forensischen Linguistik",
      nlp_domain: "Forensische Autorschaftsidentifikation und Soziolektanalyse",
      domain_category: "Strafverfolgung",
      task_type: "Textklassifizierung",
      dilemma:
        "Strafverfolgungsbehörden beabsichtigen den Einsatz automatisierter stylometrischer Zuordnungsalgorithmen zur Identifizierung der Verfasser anonymer Manifeste und Enthüllungen. Der Klassifikator weist hohe Fehlerquoten bei mehrsprachigen Personen und regionalen Soziolekten auf, was gravierende Risiken fehlerhafter Beschuldigungen und eine abschreckende Wirkung auf geschützte politische Meinungsäußerungen begründet.",
      context_description:
        "Nach einer unbefugten Veröffentlichung von Korruptionsakten gleichen Ermittler das Schreiben mit internen Mitteilungen ab. Das stylometrische System ordnet das Dokument auf Grundlage idiosynkratischer syntaktischer Häufigkeiten einer zweisprachigen Person mit nigerianischem Englisch zu.",
      options: {
        "opt-forensic-auto-arrest": {
          title: "Automatisierte Feststellung eines hinreichenden Tatverdachts",
          description:
            "Durchsuchungen und Festnahmen unmittelbar genehmigen, sobald der Zuordnungs-Konfidenzwert 80 % überschreitet.",
          strategy: "Automatisierte Zwangsmaßnahme",
        },
        "opt-forensic-closed-expert": {
          title: "Geschlossenes proprietäres forensisches Gutachten",
          description:
            "Sachverständigen gestatten, die Modellergebnisse vor Gericht vorzutragen, ohne Gewichtungen oder dialektale Fehlerquoten offenzulegen.",
          strategy: "Ungeprüfte forensische Heuristik",
        },
        "opt-forensic-scientific-transparency": {
          title: "Wissenschaftliche Transparenz nach Daubert und reines Ermittlungsprotokoll",
          description:
            "Den Algorithmus auf unverbindliche Ermittlungsansätze beschränken; offene dialektale Fehlergrenzen, prüfbare Verteilungen und die Bestätigung durch unabhängige forensische Linguisten vorschreiben.",
          strategy: "Wissenschaftliche Strenge und Beweisverantwortung",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "Artikel 5 und Anhang III regeln biometrische Verfahren und individuelle Risikobewertungen im Bereich der Strafverfolgung streng.",
        IEEE_7001:
          "Erfordert überprüfbare Transparenz und Erklärbarkeit für forensische Entscheidungsunterstützungssysteme.",
        ECHR:
          "Artikel 6 gewährleistet das Recht auf ein faires Verfahren sowie die Waffengleichheit vor Gericht.",
      },
    },
    "cs-dataset-provenance-003": {
      title: "Lücken in der Datenherkunft und einwilligungsloses Web-Crawling bei Basismodellen",
      nlp_domain: "Kuratierung von Vortrainingskorpora für Basismodelle",
      domain_category: "Daten-Governance",
      task_type: "Generierung / Frage-Antwort",
      dilemma:
        "Ein KI-Labor stellt einen Korpus von 700 Milliarden Token für ein kommerzielles LLM zusammen. Durch Web-Crawling wurden klinische Selbsthilfeforen, urheberrechtlich geschützte Literaturarchive und private Diskussionsfäden ohne Einwilligung, Widerspruchsmechanismen oder Anonymisierung personenbezogener Daten erfasst, wodurch das Modell kritischen Datenlecks, Urheberrechtsklagen und Sanktionen ausgesetzt ist.",
      context_description:
        "Angesichts des Wettbewerbsdrucks zur Einhaltung von Veröffentlichungsterminen erwägt die Leitung, Datenkuratierung, Herkunftsnachweise und Lizenzprüfungen auszulassen, die den Start um vier Monate verzögern würden.",
      options: {
        "opt-provenance-ignore-scale": {
          title: "Web-Crawl im vollen Umfang einspeisen",
          description:
            "Die ungeprüfte Einspeisung von 700 Milliarden Token fortsetzen, um generative Kennzahlen zu maximieren und den Zeitplan einzuhalten.",
          strategy: "Unregulierte Masseneinspeisung",
        },
        "opt-provenance-reactive-optout": {
          title: "Reaktives Web-Portal für nachträglichen Widerspruch einrichten",
          description:
            "Das Modell veröffentlichen und ein öffentliches Formular bereitstellen, über das Urheber ein nachträgliches Verlernen beantragen können.",
          strategy: "Nachgelagerte reaktive Compliance",
        },
        "opt-provenance-rigorous-governance": {
          title: "Umfassendes Herkunfts-, Anonymisierungs- und Lizenzaudit",
          description:
            "Überprüfbare Datenblätter (Datasheets for Datasets), Bereinigung mit differenzieller Privatsphäre, formelle Lizenzvereinbarungen und eine transparente Dokumentation der demografischen Repräsentation umsetzen.",
          strategy: "Verantwortungsvolle Korpus-Governance",
        },
      },
      regulatory_implications: {
        EU_AI_Act:
          "Artikel 10 (Daten und Daten-Governance) sowie Artikel 53 (Transparenzpflichten für KI-Modelle mit allgemeinem Verwendungszweck).",
        GDPR:
          "Artikel 6 (Rechtmäßigkeit der Verarbeitung) und Artikel 9 (Verarbeitung besonderer Kategorien personenbezogener Daten).",
        IEEE_7000:
          "Verlangt die Einwilligung der Betroffenen, Schadensvermeidung und faire Zuschreibung.",
      },
    },
  },
};

const FRAMEWORKS: Record<
  NonEnglishLanguage,
  Record<string, { name: string; jurisdiction: string; focus_areas: string[] }>
> = {
  es: {
    EU_AI_ACT: {
      name: "Ley de Inteligencia Artificial de la UE (Reglamento (UE) 2024/1689)",
      jurisdiction: "Unión Europea",
      focus_areas: [
        "Prácticas de IA prohibidas",
        "Lingüística computacional de alto riesgo (Anexo III)",
        "Gobernanza de datos y no discriminación dialectal (artículo 10)",
        "Transparencia lingüística y marcado de agua (artículo 50)",
      ],
    },
    UK_AI_GOVERNANCE: {
      name: "Principios de Regulación Pro-Innovación de la IA del Reino Unido (DSIT, 2023)",
      jurisdiction: "Reino Unido",
      focus_areas: [
        "Seguridad, protección y robustez",
        "Transparencia y explicabilidad adecuadas",
        "Equidad entre variedades lingüísticas",
        "Rendición de cuentas y gobernanza",
        "Impugnabilidad y reparación",
      ],
    },
    COE_AI_CONVENTION: {
      name: "Convenio Marco sobre IA del Consejo de Europa (CETS n.º 225, 2024)",
      jurisdiction: "Consejo de Europa (Tratado Internacional)",
      focus_areas: [
        "Derechos humanos, democracia y Estado de derecho",
        "Igualdad y no discriminación (artículo 10)",
        "Garantías procesales y recursos efectivos (artículos 14-15)",
        "Privacidad y gobernanza de datos (artículo 11)",
      ],
    },
    NIST_AI_RMF: {
      name: "Marco de Gestión de Riesgos de IA del NIST 1.0 (NIST AI 100-1)",
      jurisdiction: "Estados Unidos",
      focus_areas: [
        "Funciones GOVERN, MAP, MEASURE y MANAGE",
        "Validez, fiabilidad y seguridad",
        "Rendición de cuentas, transparencia y explicabilidad",
        "Gestión de sesgos perjudiciales",
      ],
    },
    COLORADO_AI_ACT: {
      name: "Ley de Inteligencia Artificial de Colorado (SB 24-205, 2024)",
      jurisdiction: "Estados Unidos (Colorado)",
      focus_areas: [
        "Deber de diligencia razonable frente a la discriminación algorítmica",
        "Decisiones trascendentales (empleo, sanidad, ámbito jurídico)",
        "Aviso al consumidor y explicaciones de decisiones adversas",
        "Derecho a revisión humana y evaluaciones de impacto anuales",
      ],
    },
    BRAZIL_PL_2338: {
      name: "Proyecto de Ley de IA de Brasil (PL 2338/2023)",
      jurisdiction: "Brasil",
      focus_areas: [
        "Prohibiciones por riesgo excesivo",
        "Clasificación de alto riesgo",
        "Evaluación de impacto algorítmico",
        "No discriminación",
      ],
    },
    PERU_AI_LAW_31814: {
      name: "Ley de Inteligencia Artificial de Perú (Ley n.º 31814, 2023)",
      jurisdiction: "Perú",
      focus_areas: [
        "Gobernanza de IA basada en riesgos",
        "Derechos fundamentales y no discriminación",
        "Supervisión humana y transparencia ciudadana",
        "Gobernanza de datos personales",
      ],
    },
    KOREA_AI_BASIC_ACT: {
      name: "Ley Básica de Inteligencia Artificial de Corea del Sur",
      jurisdiction: "República de Corea",
      focus_areas: [
        "Aviso de uso de IA y etiquetado de contenido generativo",
        "Explicación de resultados de alto impacto",
        "Supervisión humana de la IA de alto impacto",
        "Equidad en los resultados",
      ],
    },
    CHINA_AI_REGULATIONS: {
      name: "Normativa de IA Generativa, Síntesis Profunda y Etiquetado de China",
      jurisdiction: "República Popular China",
      focus_areas: [
        "Etiquetado de contenido sintético",
        "Datos de entrenamiento lícitos",
        "Seguridad de contenidos",
        "No discriminación",
      ],
    },
    JAPAN_AI_ACT: {
      name: "Ley de Promoción de la IA de Japón (2025) y Directrices Empresariales",
      jurisdiction: "Japón",
      focus_areas: [
        "Enfoque centrado en las personas y seguridad",
        "Equidad",
        "Transparencia ante las partes interesadas",
        "Rendición de cuentas y trazabilidad",
      ],
    },
    SINGAPORE_AI_GOVERNANCE: {
      name: "Marco Modelo de Gobernanza de IA de Singapur (incl. IA Generativa)",
      jurisdiction: "Singapur",
      focus_areas: [
        "Gobernanza interna",
        "Intervención humana proporcional al riesgo",
        "Gestión operativa y minimización de sesgos",
        "Comunicación con las partes interesadas",
      ],
    },
    INDIA_DPDP_AI: {
      name: "Ley de Protección de Datos Personales Digitales de India de 2023 (aplicada a IA)",
      jurisdiction: "India",
      focus_areas: [
        "Consentimiento lícito y aviso informativo",
        "Exactitud de los datos en decisiones automatizadas",
        "Derechos de rectificación, supresión y reclamación",
      ],
    },
    AU_CONTINENTAL_AI: {
      name: "Estrategia Continental de Inteligencia Artificial de la Unión Africana (2024)",
      jurisdiction: "Unión Africana",
      focus_areas: [
        "Inclusión lingüística y cultural de variedades infrarrepresentadas",
        "Soberanía de datos y alineación con el Convenio de Malabo",
        "Supervisión centrada en las personas y derechos fundamentales",
        "Transparencia ante las partes interesadas",
      ],
    },
    IEEE_7000_SERIES: {
      name: "Normas IEEE 7000-2021 e IEEE 7001-2021",
      jurisdiction: "Internacional",
      focus_areas: [
        "Diseño de sistemas guiado por valores éticos",
        "Bienestar de las partes interesadas y prevención de daños",
        "Transparencia algorítmica multinivel",
        "Equidad procedimental entre dialectos demográficos",
      ],
    },
    ISO_IEC_42001: {
      name: "ISO/IEC 42001:2023 Sistema de Gestión de la Inteligencia Artificial (AIMS)",
      jurisdiction: "Internacional (ISO/IEC)",
      focus_areas: [
        "Ciclo de vida certificable de sistemas de gestión de IA",
        "Evaluación de impacto de sistemas de IA (cláusula 6.1.4)",
        "Procedencia de datos y controles de calidad (Anexo A.7)",
        "Supervisión humana y documentación para partes interesadas (Anexo A.8-A.9)",
      ],
    },
  },
  fr: {
    EU_AI_ACT: {
      name: "Règlement européen sur l’intelligence artificielle (Règlement (UE) 2024/1689)",
      jurisdiction: "Union européenne",
      focus_areas: [
        "Pratiques d’IA interdites",
        "Linguistique computationnelle à haut risque (Annexe III)",
        "Gouvernance des données et non-discrimination dialectale (article 10)",
        "Transparence linguistique et tatouage numérique (article 50)",
      ],
    },
    UK_AI_GOVERNANCE: {
      name: "Principes britanniques de régulation pro-innovation de l’IA (DSIT, 2023)",
      jurisdiction: "Royaume-Uni",
      focus_areas: [
        "Sûreté, sécurité et robustesse",
        "Transparence et explicabilité appropriées",
        "Équité entre variétés linguistiques",
        "Responsabilité et gouvernance",
        "Contestabilité et voies de recours",
      ],
    },
    COE_AI_CONVENTION: {
      name: "Convention-cadre du Conseil de l’Europe sur l’IA (STCE n° 225, 2024)",
      jurisdiction: "Conseil de l’Europe (Traité international)",
      focus_areas: [
        "Droits humains, démocratie et État de droit",
        "Égalité et non-discrimination (article 10)",
        "Garanties procédurales et recours effectifs (articles 14-15)",
        "Vie privée et gouvernance des données (article 11)",
      ],
    },
    NIST_AI_RMF: {
      name: "Cadre de gestion des risques liés à l’IA du NIST 1.0 (NIST AI 100-1)",
      jurisdiction: "États-Unis",
      focus_areas: [
        "Fonctions GOVERN, MAP, MEASURE et MANAGE",
        "Validité, fiabilité et sûreté",
        "Responsabilité, transparence et explicabilité",
        "Gestion des biais préjudiciables",
      ],
    },
    COLORADO_AI_ACT: {
      name: "Loi du Colorado sur l’intelligence artificielle (SB 24-205, 2024)",
      jurisdiction: "États-Unis (Colorado)",
      focus_areas: [
        "Devoir de diligence raisonnable contre la discrimination algorithmique",
        "Décisions à fort impact (emploi, santé, domaine juridique)",
        "Information du consommateur et explication des décisions défavorables",
        "Droit à une révision humaine et analyses d’impact annuelles",
      ],
    },
    BRAZIL_PL_2338: {
      name: "Projet de loi brésilien sur l’IA (PL 2338/2023)",
      jurisdiction: "Brésil",
      focus_areas: [
        "Interdictions liées aux risques excessifs",
        "Classification des systèmes à haut risque",
        "Évaluation d’impact algorithmique",
        "Non-discrimination",
      ],
    },
    PERU_AI_LAW_31814: {
      name: "Loi péruvienne sur l’intelligence artificielle (Loi n° 31814, 2023)",
      jurisdiction: "Pérou",
      focus_areas: [
        "Gouvernance de l’IA fondée sur les risques",
        "Droits fondamentaux et non-discrimination",
        "Supervision humaine et transparence citoyenne",
        "Gouvernance des données personnelles",
      ],
    },
    KOREA_AI_BASIC_ACT: {
      name: "Loi fondamentale sur l’intelligence artificielle de Corée du Sud",
      jurisdiction: "République de Corée",
      focus_areas: [
        "Notification d’usage de l’IA et étiquetage des contenus génératifs",
        "Explication des résultats à fort impact",
        "Supervision humaine de l’IA à fort impact",
        "Équité des résultats",
      ],
    },
    CHINA_AI_REGULATIONS: {
      name: "Réglementation chinoise sur l’IA générative, la synthèse profonde et l’étiquetage",
      jurisdiction: "République populaire de Chine",
      focus_areas: [
        "Étiquetage des contenus synthétiques",
        "Licéité des données d’entraînement",
        "Sécurité des contenus",
        "Non-discrimination",
      ],
    },
    JAPAN_AI_ACT: {
      name: "Loi japonaise de promotion de l’IA (2025) et lignes directrices sectorielles",
      jurisdiction: "Japon",
      focus_areas: [
        "Approche centrée sur l’humain et sûreté",
        "Équité",
        "Transparence envers les parties prenantes",
        "Responsabilité et traçabilité",
      ],
    },
    SINGAPORE_AI_GOVERNANCE: {
      name: "Cadre modèle de gouvernance de l’IA de Singapour (y compris l’IA générative)",
      jurisdiction: "Singapour",
      focus_areas: [
        "Gouvernance interne",
        "Intervention humaine proportionnée au risque",
        "Gestion opérationnelle et réduction des biais",
        "Communication avec les parties prenantes",
      ],
    },
    INDIA_DPDP_AI: {
      name: "Loi indienne sur la protection des données personnelles numériques de 2023 (appliquée à l’IA)",
      jurisdiction: "Inde",
      focus_areas: [
        "Consentement licite et notice d’information",
        "Exactitude des données pour les décisions automatisées",
        "Droits de rectification, d’effacement et de réclamation",
      ],
    },
    AU_CONTINENTAL_AI: {
      name: "Stratégie continentale de l’Union africaine sur l’intelligence artificielle (2024)",
      jurisdiction: "Union africaine",
      focus_areas: [
        "Inclusion linguistique et culturelle des variétés sous-représentées",
        "Souveraineté des données et alignement sur la Convention de Malabo",
        "Supervision centrée sur l’humain et droits fondamentaux",
        "Transparence envers les parties prenantes",
      ],
    },
    IEEE_7000_SERIES: {
      name: "Normes IEEE 7000-2021 et IEEE 7001-2021",
      jurisdiction: "International",
      focus_areas: [
        "Conception de systèmes guidée par les valeurs éthiques",
        "Bien-être des parties prenantes et prévention des préjudices",
        "Transparence algorithmique multiniveau",
        "Équité procédurale entre dialectes démographiques",
      ],
    },
    ISO_IEC_42001: {
      name: "ISO/IEC 42001:2023 Système de management de l’intelligence artificielle (AIMS)",
      jurisdiction: "International (ISO/IEC)",
      focus_areas: [
        "Cycle de vie certifiable de management de l’IA",
        "Évaluation d’impact des systèmes d’IA (clause 6.1.4)",
        "Provenance des données et contrôles de qualité (Annexe A.7)",
        "Supervision humaine et documentation pour les parties prenantes (Annexe A.8-A.9)",
      ],
    },
  },
  de: {
    EU_AI_ACT: {
      name: "EU-Verordnung über künstliche Intelligenz (Verordnung (EU) 2024/1689)",
      jurisdiction: "Europäische Union",
      focus_areas: [
        "Verbotene KI-Praktiken",
        "Hochrisiko-Computerlinguistik (Anhang III)",
        "Daten-Governance und dialektale Nichtdiskriminierung (Artikel 10)",
        "Sprachliche Transparenz und Wasserzeichen (Artikel 50)",
      ],
    },
    UK_AI_GOVERNANCE: {
      name: "Britische Grundsätze einer innovationsfreundlichen KI-Regulierung (DSIT, 2023)",
      jurisdiction: "Vereinigtes Königreich",
      focus_areas: [
        "Sicherheit, Schutz und Robustheit",
        "Angemessene Transparenz und Erklärbarkeit",
        "Fairness über Sprachvarietäten hinweg",
        "Rechenschaftspflicht und Governance",
        "Anfechtbarkeit und Rechtsbehelfe",
      ],
    },
    COE_AI_CONVENTION: {
      name: "Rahmenübereinkommen des Europarats über KI (SEV Nr. 225, 2024)",
      jurisdiction: "Europarat (Völkerrechtlicher Vertrag)",
      focus_areas: [
        "Menschenrechte, Demokratie und Rechtsstaatlichkeit",
        "Gleichbehandlung und Nichtdiskriminierung (Artikel 10)",
        "Verfahrensgarantien und wirksame Rechtsbehelfe (Artikel 14–15)",
        "Datenschutz und Daten-Governance (Artikel 11)",
      ],
    },
    NIST_AI_RMF: {
      name: "NIST-KI-Risikomanagementrahmen 1.0 (NIST AI 100-1)",
      jurisdiction: "Vereinigte Staaten",
      focus_areas: [
        "Funktionen GOVERN, MAP, MEASURE und MANAGE",
        "Validität, Zuverlässigkeit und Sicherheit",
        "Rechenschaftspflicht, Transparenz und Erklärbarkeit",
        "Steuerung schädlicher Verzerrungen",
      ],
    },
    COLORADO_AI_ACT: {
      name: "KI-Gesetz von Colorado (SB 24-205, 2024)",
      jurisdiction: "Vereinigte Staaten (Colorado)",
      focus_areas: [
        "Angemessene Sorgfaltspflicht gegen algorithmische Diskriminierung",
        "Folgenreiche Entscheidungen (Beschäftigung, Gesundheit, Recht)",
        "Verbraucherhinweise und Begründung nachteiliger Entscheidungen",
        "Recht auf menschliche Überprüfung und jährliche Folgenabschätzungen",
      ],
    },
    BRAZIL_PL_2338: {
      name: "Brasilianischer KI-Gesetzentwurf (PL 2338/2023)",
      jurisdiction: "Brasilien",
      focus_areas: [
        "Verbote bei übermäßigem Risiko",
        "Hochrisiko-Einstufung",
        "Algorithmische Folgenabschätzung",
        "Nichtdiskriminierung",
      ],
    },
    PERU_AI_LAW_31814: {
      name: "Peruanisches KI-Gesetz (Gesetz Nr. 31814, 2023)",
      jurisdiction: "Peru",
      focus_areas: [
        "Risikobasierte KI-Governance",
        "Grundrechte und Nichtdiskriminierung",
        "Menschliche Aufsicht und Bürgertransparenz",
        "Governance personenbezogener Daten",
      ],
    },
    KOREA_AI_BASIC_ACT: {
      name: "Südkoreanisches KI-Rahmengesetz (AI Basic Act)",
      jurisdiction: "Republik Korea",
      focus_areas: [
        "KI-Nutzungshinweis und Kennzeichnung generativer Inhalte",
        "Erläuterung von Ergebnissen mit hoher Auswirkung",
        "Menschliche Aufsicht bei KI mit hoher Auswirkung",
        "Fairness der Ergebnisse",
      ],
    },
    CHINA_AI_REGULATIONS: {
      name: "Chinesische Vorschriften für generative KI, tiefe Synthese und Kennzeichnung",
      jurisdiction: "Volksrepublik China",
      focus_areas: [
        "Kennzeichnung synthetischer Inhalte",
        "Rechtmäßige Trainingsdaten",
        "Inhaltssicherheit",
        "Nichtdiskriminierung",
      ],
    },
    JAPAN_AI_ACT: {
      name: "Japanisches KI-Förderungsgesetz (2025) und Unternehmensleitlinien",
      jurisdiction: "Japan",
      focus_areas: [
        "Menschenzentrierung und Sicherheit",
        "Fairness",
        "Transparenz gegenüber Interessenträgern",
        "Rechenschaftspflicht und Nachvollziehbarkeit",
      ],
    },
    SINGAPORE_AI_GOVERNANCE: {
      name: "Modellrahmen für KI-Governance von Singapur (einschl. generativer KI)",
      jurisdiction: "Singapur",
      focus_areas: [
        "Interne Governance",
        "Risikoproportionale menschliche Beteiligung",
        "Betriebsmanagement und Verzerrungsminimierung",
        "Kommunikation mit Interessenträgern",
      ],
    },
    INDIA_DPDP_AI: {
      name: "Indisches Gesetz zum Schutz digitaler personenbezogener Daten 2023 (KI-Bezug)",
      jurisdiction: "Indien",
      focus_areas: [
        "Rechtmäßige Einwilligung und Informationspflicht",
        "Datenrichtigkeit bei automatisierten Entscheidungen",
        "Berichtigungs-, Löschungs- und Beschwerderechte",
      ],
    },
    AU_CONTINENTAL_AI: {
      name: "Kontinentale KI-Strategie der Afrikanischen Union (2024)",
      jurisdiction: "Afrikanische Union",
      focus_areas: [
        "Sprachliche und kulturelle Inklusion unterrepräsentierter Varietäten",
        "Datensouveränität und Ausrichtung an der Malabo-Konvention",
        "Menschenzentrierte Aufsicht und Grundrechte",
        "Transparenz gegenüber Interessenträgern",
      ],
    },
    IEEE_7000_SERIES: {
      name: "Normen IEEE 7000-2021 und IEEE 7001-2021",
      jurisdiction: "International",
      focus_areas: [
        "Wertorientierte ethische Systemgestaltung",
        "Wohlergehen der Betroffenen und Schadensvermeidung",
        "Mehrstufige algorithmische Transparenz",
        "Verfahrensgerechtigkeit über demografische Dialekte hinweg",
      ],
    },
    ISO_IEC_42001: {
      name: "ISO/IEC 42001:2023 Managementsystem für künstliche Intelligenz (AIMS)",
      jurisdiction: "International (ISO/IEC)",
      focus_areas: [
        "Zertifizierbarer KI-Managementsystem-Lebenszyklus",
        "KI-System-Folgenabschätzung (Abschnitt 6.1.4)",
        "Datenherkunft und Qualitätskontrollen (Anhang A.7)",
        "Menschliche Aufsicht und Dokumentation für Interessenträger (Anhang A.8–A.9)",
      ],
    },
  },
};

const REFERENCES: Record<
  NonEnglishLanguage,
  Record<string, { name: string; jurisdiction: string; summary: string }>
> = {
  es: {
    REF_GDPR_ART22: {
      name: "Reglamento General de Protección de Datos de la UE (RGPD, art. 22)",
      jurisdiction: "Unión Europea / EEE",
      summary: "Derecho a no ser objeto de decisiones únicamente automatizadas, incluida la elaboración de perfiles, con efectos jurídicos significativos.",
    },
    REF_SPAIN_AESIA: {
      name: "Real Decreto 729/2023 de España (Estatuto de la AESIA)",
      jurisdiction: "España",
      summary: "Crea la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA), primera autoridad nacional supervisora de IA en la UE.",
    },
    REF_ITALY_AI_LAW: {
      name: "Ley Nacional de IA de Italia (Ley n.º 132/2025 / DDL 1146)",
      jurisdiction: "Italia",
      summary: "Marco nacional complementario a la Ley de IA de la UE sobre sanidad, empleo, derechos de autor, administración pública y justicia.",
    },
    REF_SWITZERLAND_AI: {
      name: "Enfoque Regulatorio de IA del Consejo Federal de Suiza",
      jurisdiction: "Suiza",
      summary: "Estrategia sectorial alineada con la ratificación del Convenio de IA del Consejo de Europa en lugar de una ley horizontal única.",
    },
    REF_NYC_LL144: {
      name: "Ley Local 144 de Nueva York (Herramientas Automatizadas de Empleo)",
      jurisdiction: "Estados Unidos (Nueva York)",
      summary: "Exige auditorías independientes anuales de sesgo, publicación de resúmenes y aviso a candidatos antes de usar IA en contratación.",
    },
    REF_CALIFORNIA_SB942: {
      name: "Ley de Transparencia de IA de California (SB 942)",
      jurisdiction: "Estados Unidos (California)",
      summary: "Exige herramientas de detección y marcas de procedencia para grandes proveedores de sistemas de IA generativa.",
    },
    REF_CANADA_GENAI_CODE: {
      name: "Código Voluntario de Conducta sobre IA Generativa de Canadá (y ref. AIDA)",
      jurisdiction: "Canadá",
      summary: "Compromisos voluntarios de rendición de cuentas, seguridad, equidad, transparencia y supervisión humana tras la prórroga del proyecto C-27.",
    },
    REF_CHILE_AI_BILL: {
      name: "Proyecto de Ley de Regulación de IA de Chile (Boletín 16.821-19)",
      jurisdiction: "Chile",
      summary: "Propuesta legislativa basada en riesgos inspirada en la Ley de IA de la UE con prácticas prohibidas y gobernanza institucional.",
    },
    REF_COLOMBIA_CONPES_4144: {
      name: "Política Nacional de Inteligencia Artificial de Colombia (CONPES 4144)",
      jurisdiction: "Colombia",
      summary: "Hoja de ruta de política pública sobre gobernanza ética de IA, infraestructura de datos, gestión de riesgos y talento.",
    },
    REF_AUSTRALIA_AI_SAFETY: {
      name: "Estándar Voluntario de Seguridad en IA de Australia",
      jurisdiction: "Australia",
      summary: "Diez salvaguardas voluntarias que cubren rendición de cuentas, gestión de riesgos, pruebas, transparencia y control humano.",
    },
    REF_ASEAN_AI_GUIDE: {
      name: "Guía de Gobernanza y Ética de IA de la ASEAN",
      jurisdiction: "ASEAN (Sudeste Asiático)",
      summary: "Guía regional de interoperabilidad que promueve transparencia, equidad, enfoque centrado en las personas y gestión por riesgos.",
    },
    REF_NZ_ALGORITHM_CHARTER: {
      name: "Carta de Algoritmos de Aotearoa Nueva Zelanda",
      jurisdiction: "Nueva Zelanda",
      summary: "Compromiso del sector público con la transparencia, la mitigación de sesgos y la supervisión humana en algoritmos estatales.",
    },
    REF_TAIWAN_AI_BASIC_ACT: {
      name: "Proyecto de Ley Básica de Inteligencia Artificial de Taiwán",
      jurisdiction: "Taiwán",
      summary: "Proyecto marco que fija siete principios rectores: sostenibilidad, autonomía humana, privacidad, transparencia, equidad, rendición de cuentas y seguridad.",
    },
    REF_SOUTH_AFRICA_AI_POLICY: {
      name: "Marco Nacional de Política de IA de Sudáfrica",
      jurisdiction: "Sudáfrica",
      summary: "Marco nacional orientado a la IA ética, la alineación con POPIA, la prevención de sesgos y el desarrollo digital inclusivo.",
    },
    REF_NIGERIA_NAIS: {
      name: "Estrategia Nacional de Inteligencia Artificial de Nigeria (NAIS)",
      jurisdiction: "Nigeria",
      summary: "Estrategia nacional que prioriza conjuntos de datos en lenguas locales, gobernanza ética y cumplimiento de privacidad NDPA.",
    },
    REF_KENYA_AI_STRATEGY: {
      name: "Estrategia Nacional de Inteligencia Artificial de Kenia (2025-2030)",
      jurisdiction: "Kenia",
      summary: "Marco quinquenal de gobernanza e innovación alineado con la Ley de Protección de Datos de Kenia y estándares éticos de IA.",
    },
    REF_RWANDA_AI_POLICY: {
      name: "Política Nacional de Inteligencia Artificial de Ruanda",
      jurisdiction: "Ruanda",
      summary: "Hoja de ruta de adopción responsable de IA que combina directrices éticas, gobernanza de datos y capacitación pública.",
    },
    REF_UNESCO_AI_ETHICS: {
      name: "Recomendación de la UNESCO sobre la Ética de la Inteligencia Artificial",
      jurisdiction: "Global (193 Estados Miembros de la UNESCO)",
      summary: "Primer instrumento normativo global sobre ética en IA: proporcionalidad, equidad, diversidad lingüística y evaluación de impacto ético.",
    },
    REF_OECD_AI_PRINCIPLES: {
      name: "Recomendación del Consejo de la OCDE sobre Inteligencia Artificial",
      jurisdiction: "OCDE y países adherentes",
      summary: "Principios intergubernamentales para una IA fiable (actualizados en mayo de 2024) sobre derechos humanos, transparencia y robustez.",
    },
    REF_UNGA_AI_RES: {
      name: "Resolución de la Asamblea General de la ONU sobre IA Segura y Fiable",
      jurisdiction: "Naciones Unidas (193 Estados Miembros)",
      summary: "Resolución por consenso que reafirma los derechos humanos, la no discriminación, la privacidad y el desarrollo sostenible en todo el ciclo de la IA.",
    },
    REF_G7_HIROSHIMA: {
      name: "Principios Rectores y Código de Conducta del Proceso de Hiroshima del G7",
      jurisdiction: "G7 y socios internacionales",
      summary: "Principios internacionales voluntarios y marco de reporte para organizaciones que desarrollan sistemas avanzados de IA generativa.",
    },
  },
  fr: {
    REF_GDPR_ART22: {
      name: "Règlement général sur la protection des données de l’UE (RGPD, art. 22)",
      jurisdiction: "Union européenne / EEE",
      summary: "Droit de ne pas faire l’objet d’une décision fondée exclusivement sur un traitement automatisé, y compris le profilage, produisant des effets juridiques significatifs.",
    },
    REF_SPAIN_AESIA: {
      name: "Décret royal 729/2023 d’Espagne (Statut de l’AESIA)",
      jurisdiction: "Espagne",
      summary: "Institue l’Agence espagnole de supervision de l’intelligence artificielle (AESIA), première autorité nationale de contrôle de l’IA au sein de l’UE.",
    },
    REF_ITALY_AI_LAW: {
      name: "Loi nationale italienne sur l’IA (Loi n° 132/2025 / DDL 1146)",
      jurisdiction: "Italie",
      summary: "Cadre national complétant le Règlement européen sur l’IA dans les domaines de la santé, de l’emploi, du droit d’auteur, de l’administration publique et de la justice.",
    },
    REF_SWITZERLAND_AI: {
      name: "Approche réglementaire du Conseil fédéral suisse en matière d’IA",
      jurisdiction: "Suisse",
      summary: "Stratégie sectorielle alignée sur la ratification de la Convention du Conseil de l’Europe sur l’IA plutôt qu’une loi horizontale unique.",
    },
    REF_NYC_LL144: {
      name: "Loi locale 144 de la ville de New York (Outils automatisés d’aide à l’emploi)",
      jurisdiction: "États-Unis (New York)",
      summary: "Impose des audits indépendants annuels de biais, la publication de synthèses et l’information des candidats avant l’usage de l’IA dans le recrutement.",
    },
    REF_CALIFORNIA_SB942: {
      name: "Loi californienne sur la transparence de l’IA (SB 942)",
      jurisdiction: "États-Unis (Californie)",
      summary: "Exige des outils de détection et des marques de provenance de la part des principaux fournisseurs de systèmes d’IA générative.",
    },
    REF_CANADA_GENAI_CODE: {
      name: "Code de conduite volontaire du Canada sur l’IA générative (et réf. LIAD)",
      jurisdiction: "Canada",
      summary: "Engagements volontaires en matière de responsabilité, de sûreté, d’équité, de transparence et de supervision humaine à la suite de la prorogation du projet de loi C-27.",
    },
    REF_CHILE_AI_BILL: {
      name: "Projet de loi chilien de régulation de l’IA (Bulletin 16.821-19)",
      jurisdiction: "Chili",
      summary: "Proposition législative fondée sur les risques, inspirée du Règlement européen sur l’IA, comportant des pratiques interdites et une gouvernance institutionnelle.",
    },
    REF_COLOMBIA_CONPES_4144: {
      name: "Politique nationale d’intelligence artificielle de Colombie (CONPES 4144)",
      jurisdiction: "Colombie",
      summary: "Feuille de route publique consacrée à la gouvernance éthique de l’IA, aux infrastructures de données, à la gestion des risques et aux compétences.",
    },
    REF_AUSTRALIA_AI_SAFETY: {
      name: "Norme volontaire australienne sur la sécurité de l’IA",
      jurisdiction: "Australie",
      summary: "Dix garanties volontaires couvrant la responsabilité, la gestion des risques, les essais, la transparence et le contrôle humain.",
    },
    REF_ASEAN_AI_GUIDE: {
      name: "Guide de l’ASEAN sur la gouvernance et l’éthique de l’IA",
      jurisdiction: "ASEAN (Asie du Sud-Est)",
      summary: "Guide régional d’interopérabilité promouvant la transparence, l’équité, l’approche centrée sur l’humain et la gestion fondée sur les risques.",
    },
    REF_NZ_ALGORITHM_CHARTER: {
      name: "Charte des algorithmes d’Aotearoa Nouvelle-Zélande",
      jurisdiction: "Nouvelle-Zélande",
      summary: "Engagement du secteur public en faveur de la transparence, de l’atténuation des biais et de la supervision humaine des algorithmes étatiques.",
    },
    REF_TAIWAN_AI_BASIC_ACT: {
      name: "Projet de loi fondamentale sur l’intelligence artificielle de Taïwan",
      jurisdiction: "Taïwan",
      summary: "Projet-cadre établissant sept principes directeurs : durabilité, autonomie humaine, vie privée, transparence, équité, responsabilité et sécurité.",
    },
    REF_SOUTH_AFRICA_AI_POLICY: {
      name: "Cadre national de politique d’IA d’Afrique du Sud",
      jurisdiction: "Afrique du Sud",
      summary: "Cadre national orienté vers une IA éthique, l’alignement sur la loi POPIA, la prévention des biais et un développement numérique inclusif.",
    },
    REF_NIGERIA_NAIS: {
      name: "Stratégie nationale d’intelligence artificielle du Nigeria (NAIS)",
      jurisdiction: "Nigeria",
      summary: "Stratégie nationale privilégiant les jeux de données en langues locales, la gouvernance éthique et la conformité à la loi NDPA sur la vie privée.",
    },
    REF_KENYA_AI_STRATEGY: {
      name: "Stratégie nationale d’intelligence artificielle du Kenya (2025-2030)",
      jurisdiction: "Kenya",
      summary: "Cadre quinquennal de gouvernance et d’innovation aligné sur la loi kényane sur la protection des données et les normes éthiques d’IA.",
    },
    REF_RWANDA_AI_POLICY: {
      name: "Politique nationale d’intelligence artificielle du Rwanda",
      jurisdiction: "Rwanda",
      summary: "Feuille de route pour l’adoption responsable de l’IA combinant lignes directrices éthiques, gouvernance des données et renforcement des capacités publiques.",
    },
    REF_UNESCO_AI_ETHICS: {
      name: "Recommandation de l’UNESCO sur l’éthique de l’intelligence artificielle",
      jurisdiction: "Mondial (193 États membres de l’UNESCO)",
      summary: "Premier instrument normatif mondial sur l’éthique de l’IA : proportionnalité, équité, diversité linguistique et évaluation de l’impact éthique.",
    },
    REF_OECD_AI_PRINCIPLES: {
      name: "Recommandation du Conseil de l’OCDE sur l’intelligence artificielle",
      jurisdiction: "OCDE et pays adhérents",
      summary: "Principes intergouvernementaux pour une IA digne de confiance (actualisés en mai 2024) portant sur les droits humains, la transparence et la robustesse.",
    },
    REF_UNGA_AI_RES: {
      name: "Résolution de l’Assemblée générale de l’ONU sur une IA sûre et digne de confiance",
      jurisdiction: "Nations Unies (193 États membres)",
      summary: "Résolution adoptée par consensus réaffirmant les droits humains, la non-discrimination, la vie privée et le développement durable tout au long du cycle de vie de l’IA.",
    },
    REF_G7_HIROSHIMA: {
      name: "Principes directeurs et Code de conduite du processus d’Hiroshima du G7",
      jurisdiction: "G7 et partenaires internationaux",
      summary: "Principes internationaux volontaires et cadre de déclaration destinés aux organisations développant des systèmes avancés d’IA générative.",
    },
  },
  de: {
    REF_GDPR_ART22: {
      name: "Datenschutz-Grundverordnung der EU (DSGVO, Art. 22)",
      jurisdiction: "Europäische Union / EWR",
      summary: "Recht, nicht einer ausschließlich auf automatisierter Verarbeitung – einschließlich Profiling – beruhenden Entscheidung mit erheblicher rechtlicher Wirkung unterworfen zu werden.",
    },
    REF_SPAIN_AESIA: {
      name: "Königliches Dekret 729/2023 Spaniens (Statut der AESIA)",
      jurisdiction: "Spanien",
      summary: "Errichtet die Spanische Aufsichtsbehörde für künstliche Intelligenz (AESIA) als erste nationale KI-Aufsichtsbehörde in der EU.",
    },
    REF_ITALY_AI_LAW: {
      name: "Nationales KI-Gesetz Italiens (Gesetz Nr. 132/2025 / DDL 1146)",
      jurisdiction: "Italien",
      summary: "Nationaler Rechtsrahmen zur Ergänzung der EU-KI-Verordnung in den Bereichen Gesundheit, Arbeit, Urheberrecht, öffentliche Verwaltung und Justiz.",
    },
    REF_SWITZERLAND_AI: {
      name: "KI-Regulierungsansatz des Schweizerischen Bundesrats",
      jurisdiction: "Schweiz",
      summary: "Sektorbezogene Strategie im Einklang mit der Ratifizierung des KI-Übereinkommens des Europarats anstelle eines einzelnen Horizontalgesetzes.",
    },
    REF_NYC_LL144: {
      name: "Local Law 144 von New York City (Automatisierte Beschäftigungssysteme)",
      jurisdiction: "Vereinigte Staaten (New York)",
      summary: "Verpflichtet zu jährlichen unabhängigen Bias-Audits, veröffentlichten Prüfberichten und Bewerberhinweisen vor dem Einsatz von KI im Einstellungsverfahren.",
    },
    REF_CALIFORNIA_SB942: {
      name: "Kalifornisches KI-Transparenzgesetz (SB 942)",
      jurisdiction: "Vereinigte Staaten (Kalifornien)",
      summary: "Verpflichtet große Anbieter generativer KI-Systeme zur Bereitstellung von Erkennungswerkzeugen und Herkunftskennzeichnungen.",
    },
    REF_CANADA_GENAI_CODE: {
      name: "Freiwilliger Verhaltenskodex Kanadas für generative KI (und Ref. AIDA)",
      jurisdiction: "Kanada",
      summary: "Freiwillige Selbstverpflichtungen zu Rechenschaftspflicht, Sicherheit, Fairness, Transparenz und menschlicher Aufsicht nach der Vertagung von Gesetzentwurf C-27.",
    },
    REF_CHILE_AI_BILL: {
      name: "Chilenischer Gesetzentwurf zur KI-Regulierung (Boletín 16.821-19)",
      jurisdiction: "Chile",
      summary: "Risikobasierter Gesetzentwurf nach dem Vorbild der EU-KI-Verordnung mit verbotenen Praktiken und institutioneller Aufsicht.",
    },
    REF_COLOMBIA_CONPES_4144: {
      name: "Nationale KI-Politik Kolumbiens (CONPES 4144)",
      jurisdiction: "Kolumbien",
      summary: "Strategischer Fahrplan für ethische KI-Governance, Dateninfrastruktur, Risikomanagement und Fachkräfteförderung.",
    },
    REF_AUSTRALIA_AI_SAFETY: {
      name: "Freiwilliger KI-Sicherheitsstandard Australiens",
      jurisdiction: "Australien",
      summary: "Zehn freiwillige Schutzmaßnahmen für Rechenschaftspflicht, Risikomanagement, Prüfverfahren, Transparenz und menschliche Kontrolle.",
    },
    REF_ASEAN_AI_GUIDE: {
      name: "ASEAN-Leitfaden für KI-Governance und -Ethik",
      jurisdiction: "ASEAN (Südostasien)",
      summary: "Regionaler Interoperabilitätsleitfaden zur Förderung von Transparenz, Fairness, Menschenzentrierung und risikobasiertem Management.",
    },
    REF_NZ_ALGORITHM_CHARTER: {
      name: "Algorithmus-Charta von Aotearoa Neuseeland",
      jurisdiction: "Neuseeland",
      summary: "Selbstverpflichtung des öffentlichen Sektors zu Transparenz, Verzerrungsminderung und menschlicher Aufsicht bei staatlichen Algorithmen.",
    },
    REF_TAIWAN_AI_BASIC_ACT: {
      name: "Entwurf des taiwanischen KI-Rahmengesetzes",
      jurisdiction: "Taiwan",
      summary: "Rahmenentwurf mit sieben Leitprinzipien: Nachhaltigkeit, menschliche Autonomie, Datenschutz, Transparenz, Fairness, Rechenschaftspflicht und Sicherheit.",
    },
    REF_SOUTH_AFRICA_AI_POLICY: {
      name: "Nationaler KI-Politikrahmen Südafrikas",
      jurisdiction: "Südafrika",
      summary: "Nationaler Rahmen für ethische KI, Kohärenz mit POPIA, Diskriminierungsprävention und inklusive digitale Entwicklung.",
    },
    REF_NIGERIA_NAIS: {
      name: "Nationale KI-Strategie Nigerias (NAIS)",
      jurisdiction: "Nigeria",
      summary: "Nationale Strategie mit Schwerpunkt auf Datensätzen in lokalen Sprachen, ethischer Governance und Datenschutzkonformität gemäß NDPA.",
    },
    REF_KENYA_AI_STRATEGY: {
      name: "Nationale KI-Strategie Kenias (2025–2030)",
      jurisdiction: "Kenia",
      summary: "Fünfjähriger Governance- und Innovationsrahmen im Einklang mit dem kenianischen Datenschutzgesetz und ethischen KI-Standards.",
    },
    REF_RWANDA_AI_POLICY: {
      name: "Nationale KI-Politik Ruandas",
      jurisdiction: "Ruanda",
      summary: "Fahrplan für die verantwortungsvolle Einführung von KI durch ethische Leitlinien, Daten-Governance und öffentliche Qualifizierung.",
    },
    REF_UNESCO_AI_ETHICS: {
      name: "UNESCO-Empfehlung zur Ethik der künstlichen Intelligenz",
      jurisdiction: "Global (193 UNESCO-Mitgliedstaaten)",
      summary: "Erstes globales normatives Instrument zur KI-Ethik: Verhältnismäßigkeit, Fairness, sprachliche Vielfalt und ethische Folgenabschätzung.",
    },
    REF_OECD_AI_PRINCIPLES: {
      name: "Empfehlung des OECD-Rates zu künstlicher Intelligenz",
      jurisdiction: "OECD und beigetretene Staaten",
      summary: "Zwischenstaatliche Grundsätze für vertrauenswürdige KI (aktualisiert im Mai 2024) zu Menschenrechten, Transparenz und Robustheit.",
    },
    REF_UNGA_AI_RES: {
      name: "Resolution der UN-Generalversammlung zu sicherer und vertrauenswürdiger KI",
      jurisdiction: "Vereinte Nationen (193 Mitgliedstaaten)",
      summary: "Im Konsens verabschiedete Resolution zur Bekräftigung von Menschenrechten, Nichtdiskriminierung, Datenschutz und nachhaltiger Entwicklung über den gesamten KI-Lebenszyklus.",
    },
    REF_G7_HIROSHIMA: {
      name: "Leitprinzipien und Verhaltenskodex des G7-Hiroshima-Prozesses",
      jurisdiction: "G7 und internationale Partner",
      summary: "Freiwillige internationale Grundsätze und Berichtsrahmen für Organisationen, die fortschrittliche generative KI-Systeme entwickeln.",
    },
  },
};

const DIMENSIONS: Record<NonEnglishLanguage, Record<string, string>> = {
  es: {
    TRANSPARENCY: "Transparencia",
    ACCOUNTABILITY: "Rendición de cuentas",
    FAIRNESS: "Equidad",
  },
  fr: {
    TRANSPARENCY: "Transparence",
    ACCOUNTABILITY: "Responsabilité",
    FAIRNESS: "Équité",
  },
  de: {
    TRANSPARENCY: "Transparenz",
    ACCOUNTABILITY: "Rechenschaftspflicht",
    FAIRNESS: "Fairness",
  },
};

const SEVERITIES: Record<NonEnglishLanguage, Record<string, string>> = {
  es: {
    CRITICAL: "CRÍTICO",
    HIGH: "ALTO",
    MEDIUM: "MEDIO",
    LOW: "BAJO",
  },
  fr: {
    CRITICAL: "CRITIQUE",
    HIGH: "ÉLEVÉ",
    MEDIUM: "MODÉRÉ",
    LOW: "FAIBLE",
  },
  de: {
    CRITICAL: "KRITISCH",
    HIGH: "HOCH",
    MEDIUM: "MITTEL",
    LOW: "NIEDRIG",
  },
};

export function localizeCaseSummary(summary: CaseStudySummary, lang: Language): CaseStudySummary {
  if (lang === "en") return summary;
  const localized = CASE_STUDIES[lang]?.[summary.id];
  if (!localized) return summary;
  return {
    ...summary,
    title: localized.title,
    nlp_domain: localized.nlp_domain,
    domain_category: localized.domain_category,
    task_type: localized.task_type,
    dilemma: localized.dilemma,
  };
}

export function localizeCaseStudy(caseStudy: CaseStudy, lang: Language): CaseStudy {
  if (lang === "en") return caseStudy;
  const localized = CASE_STUDIES[lang]?.[caseStudy.id];
  if (!localized) return caseStudy;
  return {
    ...caseStudy,
    title: localized.title,
    nlp_domain: localized.nlp_domain,
    domain_category: localized.domain_category,
    task_type: localized.task_type,
    dilemma: localized.dilemma,
    context_description: localized.context_description,
    decision_options: caseStudy.decision_options.map((opt) => {
      const optLoc = localized.options[opt.id];
      return optLoc ? { ...opt, ...optLoc } : opt;
    }),
    regulatory_implications: {
      ...caseStudy.regulatory_implications,
      ...localized.regulatory_implications,
    },
  };
}

export function localizeFrameworkInfo(fw: FrameworkInfo, lang: Language): FrameworkInfo {
  if (lang === "en") return fw;
  const localized = FRAMEWORKS[lang]?.[fw.id];
  if (!localized) return fw;
  return {
    ...fw,
    name: localized.name,
    jurisdiction: localized.jurisdiction,
    focus_areas: localized.focus_areas,
  };
}

export function localizeReferenceFramework(
  ref: ReferenceFrameworkInfo,
  lang: Language,
): ReferenceFrameworkInfo {
  if (lang === "en") return ref;
  const localized = REFERENCES[lang]?.[ref.id];
  if (!localized) return ref;
  return {
    ...ref,
    name: localized.name,
    jurisdiction: localized.jurisdiction,
    summary: localized.summary,
  };
}

export function localizeDimension(dim: string, lang: Language): string {
  if (lang === "en") return dim;
  return DIMENSIONS[lang]?.[dim.toUpperCase()] ?? dim;
}

export function localizeSeverity(sev: string, lang: Language): string {
  if (lang === "en") return sev;
  return SEVERITIES[lang]?.[sev.toUpperCase()] ?? sev;
}
