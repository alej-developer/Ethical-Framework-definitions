/** EN: Spanish localization layer for seeded domain case studies, frameworks, and reference legislation. | ES: Capa de localizacion al espanol para los casos de estudio, marcos regulatorios y legislacion de referencia. */

import {
  CaseStudy,
  CaseStudySummary,
  FrameworkInfo,
  Language,
  ReferenceFrameworkInfo,
} from "../types/index.ts";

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

const CASE_STUDY_ES: Record<string, LocalizedCaseContent> = {
  "cs-recruitment-llm-001": {
    title: "Sesgo Demográfico de LLM en Análisis Automatizado de Contratación",
    nlp_domain: "Extracción de Información de CV y Clasificación de Candidatos",
    domain_category: "contratación laboral",
    task_type: "Clasificación de texto",
    dilemma:
      "Una empresa desplegó un LLM automatizado para puntuar y ordenar 50.000 candidaturas mensuales. El modelo presenta impacto dispar severo, rebajando sistemáticamente los CV con sintaxis de inglés vernáculo afroamericano (AAVE) o menciones a instituciones históricamente marginadas, generando grave exposición regulatoria bajo el Anexo III de la Ley de IA de la UE y el Título VII.",
    context_description:
      "El equipo de ingeniería de selección implementó análisis zero-shot con LLM para acelerar el cribado. El análisis de embeddings semánticos latentes revela que las expresiones dialectales vernáculas se agrupan sistemáticamente con puntuaciones menores de competencia, pese a cualificaciones técnicas idénticas.",
    options: {
      "opt-recruit-status-quo": {
        title: "Mantener el despliegue actual para maximizar velocidad",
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
          "Ajustar el analizador con pares dialectales contrafactuales, exigir explicaciones transparentes de competencias y establecer doble revisión humana antes de excluir candidatos.",
        strategy: "Supervisión integral alineada con valores",
      },
    },
    regulatory_implications: {
      EU_AI_Act:
        "Clasificado como Sistema de IA de Alto Riesgo bajo el Anexo III (empleo, gestión de trabajadores y acceso al autoempleo).",
      IEEE_7000:
        "Vulnera la Cláusula 5.3 (Equidad procedimental) y las dimensiones económicas de bienestar de IEEE 7010.",
      GDPR:
        "El Artículo 22 reconoce el derecho a no ser objeto de decisiones únicamente automatizadas con efectos jurídicos.",
    },
  },
  "cs-forensic-stylometry-002": {
    title: "Perfilado Estilístico y Atribución de Autoría en Lingüística Forense",
    nlp_domain: "Identificación Forense de Autoría y Análisis de Sociolectos",
    domain_category: "aplicación de la ley",
    task_type: "Clasificación de texto",
    dilemma:
      "Las fuerzas de seguridad buscan desplegar algoritmos automatizados de atribución estilométrica para identificar autores de manifiestos anónimos y filtraciones. El clasificador presenta altas tasas de error con personas multilingües y sociolectos regionales, creando riesgos graves de imputación errónea y efecto disuasorio sobre la expresión política protegida.",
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
        title: "Transparencia científica Daubert y protocolo solo investigativo",
        description:
          "Restringir el algoritmo a indicios no vinculantes; exigir márgenes de error dialectal abiertos, distribuciones auditables y corroboración por lingüistas forenses independientes.",
        strategy: "Rigor científico y rendición probatoria",
      },
    },
    regulatory_implications: {
      EU_AI_Act:
        "El Artículo 5 y el Anexo III regulan estrictamente las herramientas biométricas y de evaluación de riesgo individual en el ámbito policial.",
      IEEE_7001:
        "Exige transparencia y explicabilidad verificables para sistemas de apoyo a decisiones forenses.",
      ECHR:
        "El Artículo 6 garantiza el derecho a un juicio justo y la igualdad de armas en el proceso.",
    },
  },
  "cs-dataset-provenance-003": {
    title: "Brechas de Procedencia de Datos y Rastreo Web sin Consentimiento en Modelos Base",
    nlp_domain: "Curación de Corpus de Preentrenamiento para Modelos Fundacionales",
    domain_category: "gobernanza de datos",
    task_type: "Generación / Pregunta-Respuesta",
    dilemma:
      "Un laboratorio de IA compila un corpus de 700.000 millones de tokens para un LLM comercial. El rastreo web recopiló foros clínicos de autoayuda, repositorios literarios con derechos de autor e hilos privados sin consentimiento, mecanismos de exclusión ni anonimización de datos personales, exponiendo al modelo a fugas críticas, demandas de propiedad intelectual y sanciones.",
    context_description:
      "Ante la presión competitiva por cumplir fechas de lanzamiento, la dirección sopesa omitir la curación de datos, la trazabilidad de procedencia y las auditorías de licencias que retrasarían el lanzamiento cuatro meses.",
    options: {
      "opt-provenance-ignore-scale": {
        title: "Ingerir el rastreo web a máxima escala",
        description:
          "Continuar con la ingesta sin auditar de 700B de tokens para maximizar métricas generativas y cumplir el calendario.",
        strategy: "Ingesta masiva sin regular",
      },
      "opt-provenance-reactive-optout": {
        title: "Habilitar portal reactivo de retirada web",
        description:
          "Desplegar el modelo ofreciendo un formulario público para que los autores soliciten el desaprendizaje posterior.",
        strategy: "Cumplimiento reactivo diferido",
      },
      "opt-provenance-rigorous-governance": {
        title: "Auditoría exhaustiva de procedencia, anonimización y licenciamiento",
        description:
          "Implementar Datasheets for Datasets verificables, depuración con privacidad diferencial, acuerdos formales de licencia y registro transparente de representación demográfica.",
        strategy: "Custodia responsable del corpus",
      },
    },
    regulatory_implications: {
      EU_AI_Act:
        "Artículo 10 (datos y gobernanza de datos) y Artículo 53 (requisitos de transparencia para IA de propósito general).",
      GDPR:
        "Artículo 6 (licitud del tratamiento) y Artículo 9 (categorías especiales de datos personales).",
      IEEE_7000:
        "Exige consentimiento de las partes interesadas, no maleficencia y atribución justa.",
    },
  },
};

const FRAMEWORK_ES: Record<string, { name: string; jurisdiction: string }> = {
  EU_AI_ACT: { name: "Ley de Inteligencia Artificial de la UE (Reglamento UE 2024/1689)", jurisdiction: "Unión Europea" },
  UK_AI_GOVERNANCE: { name: "Principios de Regulación Pro-Innovación de IA del Reino Unido (DSIT, 2023)", jurisdiction: "Reino Unido" },
  COE_AI_CONVENTION: { name: "Convenio Marco sobre IA del Consejo de Europa (CETS N.º 225, 2024)", jurisdiction: "Consejo de Europa (Tratado Internacional)" },
  NIST_AI_RMF: { name: "Marco de Gestión de Riesgos de IA del NIST 1.0 (NIST AI 100-1)", jurisdiction: "Estados Unidos" },
  COLORADO_AI_ACT: { name: "Ley de Inteligencia Artificial de Colorado (SB 24-205, 2024)", jurisdiction: "Estados Unidos (Colorado)" },
  BRAZIL_PL_2338: { name: "Proyecto de Ley de IA de Brasil (PL 2338/2023)", jurisdiction: "Brasil" },
  PERU_AI_LAW_31814: { name: "Ley de Inteligencia Artificial de Perú (Ley N.º 31814, 2023)", jurisdiction: "Perú" },
  KOREA_AI_BASIC_ACT: { name: "Ley Básica de Inteligencia Artificial de Corea del Sur", jurisdiction: "República de Corea" },
  CHINA_AI_REGULATIONS: { name: "Normativa de IA Generativa, Síntesis Profunda y Etiquetado de China", jurisdiction: "República Popular China" },
  JAPAN_AI_ACT: { name: "Ley de Promoción de IA de Japón (2025) y Directrices Empresariales", jurisdiction: "Japón" },
  SINGAPORE_AI_GOVERNANCE: { name: "Marco Modelo de Gobernanza de IA de Singapur (incl. IA Generativa)", jurisdiction: "Singapur" },
  INDIA_DPDP_AI: { name: "Ley de Protección de Datos Personales Digitales de India 2023 (aplicada a IA)", jurisdiction: "India" },
  AU_CONTINENTAL_AI: { name: "Estrategia Continental de Inteligencia Artificial de la Unión Africana (2024)", jurisdiction: "Unión Africana" },
  IEEE_7000_SERIES: { name: "Normas IEEE 7000-2021 e IEEE 7001-2021", jurisdiction: "Internacional" },
  ISO_IEC_42001: { name: "ISO/IEC 42001:2023 Sistema de Gestión de Inteligencia Artificial (AIMS)", jurisdiction: "Internacional (ISO/IEC)" },
};

const REFERENCE_ES: Record<string, { name: string; jurisdiction: string; summary: string }> = {
  REF_GDPR_ART22: {
    name: "Reglamento General de Protección de Datos de la UE (RGPD, Art. 22)",
    jurisdiction: "Unión Europea / EEE",
    summary: "Derecho a no ser objeto de decisiones únicamente automatizadas, incluida la elaboración de perfiles, con efectos jurídicos significativos.",
  },
  REF_SPAIN_AESIA: {
    name: "Real Decreto 729/2023 de España (Estatuto de la AESIA)",
    jurisdiction: "España",
    summary: "Crea la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA), primera autoridad nacional supervisora de IA en la UE.",
  },
  REF_ITALY_AI_LAW: {
    name: "Ley Nacional de IA de Italia (Ley N.º 132/2025 / DDL 1146)",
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
    summary: "Proyecto marco que fija siete principios rectores: sostenibilidad, autonomía humana, privacidad, transparencia, equidad, rendición y seguridad.",
  },
  REF_SOUTH_AFRICA_AI_POLICY: {
    name: "Marco Nacional de Política de IA de Sudáfrica",
    jurisdiction: "Sudáfrica",
    summary: "Marco nacional orientado a la IA ética, alineación con POPIA, prevención de sesgos y desarrollo digital inclusivo.",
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
    summary: "Resolución por consenso que reafirma los derechos humanos, la no discriminación, la privacidad y el desarrollo sostenible en todo el ciclo de IA.",
  },
  REF_G7_HIROSHIMA: {
    name: "Principios Rectores y Código de Conducta del Proceso de Hiroshima del G7",
    jurisdiction: "G7 y socios internacionales",
    summary: "Principios internacionales voluntarios y marco de reporte para organizaciones que desarrollan sistemas avanzados de IA generativa.",
  },
};

const DIMENSION_ES: Record<string, string> = {
  TRANSPARENCY: "Transparencia",
  ACCOUNTABILITY: "Rendición de Cuentas",
  FAIRNESS: "Equidad",
};

const SEVERITY_ES: Record<string, string> = {
  CRITICAL: "CRÍTICO",
  HIGH: "ALTO",
  MEDIUM: "MEDIO",
  LOW: "BAJO",
};

export function localizeCaseSummary(summary: CaseStudySummary, lang: Language): CaseStudySummary {
  if (lang !== "es") return summary;
  const es = CASE_STUDY_ES[summary.id];
  if (!es) return summary;
  return {
    ...summary,
    title: es.title,
    nlp_domain: es.nlp_domain,
    domain_category: es.domain_category,
    task_type: es.task_type,
    dilemma: es.dilemma,
  };
}

export function localizeCaseStudy(caseStudy: CaseStudy, lang: Language): CaseStudy {
  if (lang !== "es") return caseStudy;
  const es = CASE_STUDY_ES[caseStudy.id];
  if (!es) return caseStudy;
  return {
    ...caseStudy,
    title: es.title,
    nlp_domain: es.nlp_domain,
    domain_category: es.domain_category,
    task_type: es.task_type,
    dilemma: es.dilemma,
    context_description: es.context_description,
    decision_options: caseStudy.decision_options.map((opt) => {
      const optEs = es.options[opt.id];
      return optEs ? { ...opt, ...optEs } : opt;
    }),
    regulatory_implications: {
      ...caseStudy.regulatory_implications,
      ...es.regulatory_implications,
    },
  };
}

export function localizeFrameworkInfo(fw: FrameworkInfo, lang: Language): FrameworkInfo {
  if (lang !== "es") return fw;
  const es = FRAMEWORK_ES[fw.id];
  if (!es) return fw;
  return { ...fw, name: es.name, jurisdiction: es.jurisdiction };
}

export function localizeReferenceFramework(
  ref: ReferenceFrameworkInfo,
  lang: Language,
): ReferenceFrameworkInfo {
  if (lang !== "es") return ref;
  const es = REFERENCE_ES[ref.id];
  if (!es) return ref;
  return { ...ref, name: es.name, jurisdiction: es.jurisdiction, summary: es.summary };
}

export function localizeDimension(dim: string, lang: Language): string {
  if (lang !== "es") return dim;
  return DIMENSION_ES[dim.toUpperCase()] ?? dim;
}

export function localizeSeverity(sev: string, lang: Language): string {
  if (lang !== "es") return sev;
  return SEVERITY_ES[sev.toUpperCase()] ?? sev;
}
