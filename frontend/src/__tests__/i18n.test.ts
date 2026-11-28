import { describe, expect, it } from "vitest";
import {
  localizeCaseStudy,
  localizeDimension,
  localizeFrameworkInfo,
  localizeReferenceFramework,
  localizeSeverity,
} from "../i18n/content_es.ts";
import { dictionary, getTranslation } from "../i18n/translations.ts";
import { CaseStudy, FrameworkInfo, ReferenceFrameworkInfo } from "../types/index.ts";

describe("Internationalization (EN / ES) parity & domain localization", () => {
  it("maintains exact key parity and non-empty values across EN and ES dictionaries", () => {
    const enKeys = Object.keys(dictionary.en).sort();
    const esKeys = Object.keys(dictionary.es).sort();
    expect(esKeys).toEqual(enKeys);

    for (const key of enKeys) {
      const k = key as keyof typeof dictionary.en;
      expect(getTranslation(k, "en").length).toBeGreaterThan(0);
      expect(getTranslation(k, "es").length).toBeGreaterThan(0);
    }
  });

  it("translates all 15 executable frameworks and dimensions into Spanish", () => {
    const frameworkIds = [
      "EU_AI_ACT",
      "UK_AI_GOVERNANCE",
      "COE_AI_CONVENTION",
      "NIST_AI_RMF",
      "COLORADO_AI_ACT",
      "BRAZIL_PL_2338",
      "PERU_AI_LAW_31814",
      "KOREA_AI_BASIC_ACT",
      "CHINA_AI_REGULATIONS",
      "JAPAN_AI_ACT",
      "SINGAPORE_AI_GOVERNANCE",
      "INDIA_DPDP_AI",
      "AU_CONTINENTAL_AI",
      "IEEE_7000_SERIES",
      "ISO_IEC_42001",
    ];

    for (const id of frameworkIds) {
      const sample: FrameworkInfo = {
        id,
        name: "Original English Name",
        jurisdiction: "Original Jurisdiction",
        region: "INTERNATIONAL",
        binding_level: "VOLUNTARY_STANDARD",
        focus_areas: ["Area"],
      };
      const es = localizeFrameworkInfo(sample, "es");
      expect(es.name).not.toBe("Original English Name");
      expect(es.jurisdiction).not.toBe("Original Jurisdiction");
    }

    expect(localizeDimension("FAIRNESS", "es")).toBe("Equidad");
    expect(localizeSeverity("CRITICAL", "es")).toBe("CRÍTICO");
  });

  it("translates seeded case studies and reference legislation when language is ES", () => {
    const sampleCase: CaseStudy = {
      id: "cs-recruitment-llm-001",
      title: "English Title",
      nlp_domain: "English Domain",
      dilemma: "English Dilemma",
      context_description: "English Context",
      task_type: "TEXT_CLASSIFICATION",
      domain_category: "recruitment",
      linguistic_artifacts: [],
      baseline_matrix: { TRANSPARENCY: 0.35, ACCOUNTABILITY: 0.4, FAIRNESS: 0.3 },
      decision_options: [
        {
          id: "opt-recruit-fairness-oversight",
          title: "English Option",
          description: "English Desc",
          strategy: "English Strategy",
          dimension_modifiers: { FAIRNESS: 0.55 },
          rationale: "Rationale",
        },
      ],
      regulatory_implications: { EU_AI_Act: "English Implication" },
      metadata: {},
    };

    const localized = localizeCaseStudy(sampleCase, "es");
    expect(localized.title).toContain("Sesgo Demográfico");
    expect(localized.decision_options[0].title).toContain("Aumento contrafactual");

    const refSample: ReferenceFrameworkInfo = {
      id: "REF_SPAIN_AESIA",
      name: "Spain Royal Decree",
      jurisdiction: "Spain",
      region: "EUROPE",
      binding_level: "LEGALLY_BINDING",
      year: "2023",
      summary: "English Summary",
      official_reference: "BOE",
    };
    const localizedRef = localizeReferenceFramework(refSample, "es");
    expect(localizedRef.jurisdiction).toBe("España");
    expect(localizedRef.summary).toContain("AESIA");
  });
});
