import { describe, expect, it } from "vitest";
import {
  localizeCaseStudy,
  localizeDimension,
  localizeFrameworkInfo,
  localizeReferenceFramework,
  localizeSeverity,
} from "../i18n/content_es.ts";
import { dictionary, getTranslation } from "../i18n/translations.ts";
import { CaseStudy, FrameworkInfo, Language, ReferenceFrameworkInfo } from "../types/index.ts";

const ALL_LANGUAGES: Language[] = ["en", "es", "fr", "de"];
const TRANSLATED_LANGUAGES: Exclude<Language, "en">[] = ["es", "fr", "de"];

describe("Internationalization (EN / ES / FR / DE) parity & formal localization", () => {
  it("maintains exact key parity and non-empty values across EN, ES, FR, and DE dictionaries", () => {
    const enKeys = Object.keys(dictionary.en).sort();

    for (const lang of ALL_LANGUAGES) {
      const langKeys = Object.keys(dictionary[lang]).sort();
      expect(langKeys).toEqual(enKeys);

      for (const key of enKeys) {
        const k = key as keyof typeof dictionary.en;
        expect(getTranslation(k, lang).trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("translates all 15 executable frameworks, dimensions, and severities into ES, FR, and DE", () => {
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

    for (const lang of TRANSLATED_LANGUAGES) {
      for (const id of frameworkIds) {
        const sample: FrameworkInfo = {
          id,
          name: "Original English Name",
          jurisdiction: "Original Jurisdiction",
          region: "INTERNATIONAL",
          binding_level: "VOLUNTARY_STANDARD",
          focus_areas: ["Area"],
        };
        const localized = localizeFrameworkInfo(sample, lang);
        expect(localized.name).not.toBe("Original English Name");
        expect(localized.jurisdiction).not.toBe("Original Jurisdiction");
      }
    }

    expect(localizeDimension("FAIRNESS", "es")).toBe("Equidad");
    expect(localizeDimension("FAIRNESS", "fr")).toBe("Équité");
    expect(localizeDimension("ACCOUNTABILITY", "de")).toBe("Rechenschaftspflicht");

    expect(localizeSeverity("CRITICAL", "es")).toBe("CRÍTICO");
    expect(localizeSeverity("HIGH", "fr")).toBe("ÉLEVÉ");
    expect(localizeSeverity("CRITICAL", "de")).toBe("KRITISCH");
  });

  it("translates seeded case studies and reference legislation into ES, FR, and DE", () => {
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

    expect(localizeCaseStudy(sampleCase, "es").title).toContain("Sesgo demográfico");
    expect(localizeCaseStudy(sampleCase, "fr").title).toContain("Biais démographique");
    expect(localizeCaseStudy(sampleCase, "de").title).toContain("Demografische Verzerrung");

    for (const lang of TRANSLATED_LANGUAGES) {
      const loc = localizeCaseStudy(sampleCase, lang);
      expect(loc.decision_options[0].title).not.toBe("English Option");
      expect(loc.regulatory_implications.EU_AI_Act).not.toBe("English Implication");
    }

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

    expect(localizeReferenceFramework(refSample, "es").jurisdiction).toBe("España");
    expect(localizeReferenceFramework(refSample, "fr").jurisdiction).toBe("Espagne");
    expect(localizeReferenceFramework(refSample, "de").jurisdiction).toBe("Spanien");
  });
});
