/** EN: Landing Dashboard component rendering an interactive Global AI Legislation World Map (Natural Earth 110m simplified public domain SVG, zero external services) linked to executable and consultation frameworks. | ES: Componente de pantalla de entrada del Dashboard que renderiza un Mapa Mundial interactivo de Legislacion en IA (SVG simplificado Natural Earth 110m de dominio publico, sin servicios externos) vinculado a los marcos evaluables y de consulta. */

import { localizeFrameworkInfo, localizeReferenceFramework } from "../i18n/content_es.ts";
import { getTranslation, Translations } from "../i18n/translations.ts";
import { actions, appStore } from "../state/store.ts";
import {
  BindingLevel,
  FrameworkInfo,
  Language,
  ReferenceFrameworkInfo,
} from "../types/index.ts";
import { escapeHtml, isSafeHttpsUrl } from "../utils/escape_html.ts";

interface TerritoryDef {
  id: string;
  names: Record<Language, string>;
  path?: string;
  labelX?: number;
  labelY?: number;
  frameworkIds: string[];
}

interface UnifiedLawEntry {
  id: string;
  name: string;
  jurisdiction: string;
  binding_level: BindingLevel;
  isExecutable: boolean;
  year?: string;
  description: string;
  officialReference?: string;
  documentUrl?: string;
}

const BINDING_LABEL: Record<BindingLevel, keyof Translations> = {
  LEGALLY_BINDING: "bindingLegallyBinding",
  VOLUNTARY_STANDARD: "bindingVoluntaryStandard",
  PROPOSED_LEGISLATION: "bindingProposedLegislation",
};

const BINDING_PRIORITY: Record<BindingLevel, number> = {
  LEGALLY_BINDING: 3,
  PROPOSED_LEGISLATION: 2,
  VOLUNTARY_STANDARD: 1,
};

// EN: Neutral landmass silhouettes (Equirectangular 1000x480, simplified Natural Earth 110m Public Domain) | ES: Siluetas continentales neutras (Equirectangular 1000x480, Natural Earth 110m simplificado de dominio publico)
const BACKDROP_LANDMASSES: string[] = [
  // Greenland
  "M 318,22 L 392,16 L 415,48 L 385,96 L 348,92 L 325,58 Z",
  // Alaska & North America backdrop
  "M 40,66 L 105,46 L 265,42 L 315,74 L 292,135 L 240,185 L 195,215 L 165,204 L 138,162 L 104,132 L 72,96 Z",
  // South America backdrop
  "M 232,226 L 306,232 L 352,276 L 332,348 L 284,424 L 258,424 L 245,350 L 222,278 Z",
  // Europe & Eurasia backdrop
  "M 455,95 L 545,62 L 620,52 L 820,44 L 935,72 L 905,138 L 835,195 L 775,235 L 705,235 L 655,208 L 592,202 L 540,164 L 468,154 Z",
  // Africa backdrop
  "M 452,168 L 552,164 L 615,218 L 598,308 L 550,388 L 512,388 L 486,306 L 442,246 L 440,196 Z",
  // Southeast Asia & Indonesia islands backdrop
  "M 762,242 L 828,256 L 866,276 L 838,288 L 786,278 Z",
  // Australia & NZ backdrop
  "M 796,308 L 896,304 L 916,374 L 856,396 L 796,366 Z",
];

// EN: Clickable jurisdictions mapped explicitly to backend executable + reference framework IDs | ES: Jurisdicciones interactivas mapeadas explicitamente a los IDs de marcos ejecutables y de consulta del backend
const TERRITORIES: TerritoryDef[] = [
  {
    id: "CA",
    names: { en: "Canada", es: "Canadá", fr: "Canada", de: "Kanada" },
    path: "M 105,54 L 278,50 L 298,108 L 245,124 L 122,124 L 95,96 Z",
    labelX: 192,
    labelY: 94,
    frameworkIds: ["REF_CANADA_GENAI_CODE"],
  },
  {
    id: "US",
    names: { en: "United States", es: "Estados Unidos", fr: "États-Unis", de: "Vereinigte Staaten" },
    path: "M 122,124 L 272,124 L 266,162 L 235,178 L 166,174 L 124,154 Z",
    labelX: 194,
    labelY: 152,
    frameworkIds: ["NIST_AI_RMF", "COLORADO_AI_ACT", "REF_NYC_LL144", "REF_CALIFORNIA_SB942"],
  },
  {
    id: "CO",
    names: { en: "Colombia", es: "Colombia", fr: "Colombie", de: "Kolumbien" },
    path: "M 236,226 L 264,226 L 268,256 L 238,258 Z",
    labelX: 251,
    labelY: 245,
    frameworkIds: ["REF_COLOMBIA_CONPES_4144"],
  },
  {
    id: "PE",
    names: { en: "Peru", es: "Perú", fr: "Pérou", de: "Peru" },
    path: "M 228,258 L 258,258 L 262,306 L 236,306 Z",
    labelX: 244,
    labelY: 285,
    frameworkIds: ["PERU_AI_LAW_31814"],
  },
  {
    id: "BR",
    names: { en: "Brazil", es: "Brasil", fr: "Brésil", de: "Brasilien" },
    path: "M 264,244 L 324,252 L 348,292 L 324,344 L 278,342 L 262,296 Z",
    labelX: 302,
    labelY: 298,
    frameworkIds: ["BRAZIL_PL_2338"],
  },
  {
    id: "CL",
    names: { en: "Chile", es: "Chile", fr: "Chili", de: "Chile" },
    path: "M 244,310 L 260,310 L 264,412 L 248,412 Z",
    labelX: 254,
    labelY: 365,
    frameworkIds: ["REF_CHILE_AI_BILL"],
  },
  {
    id: "UK",
    names: { en: "United Kingdom", es: "Reino Unido", fr: "Royaume-Uni", de: "Vereinigtes Königreich" },
    path: "M 456,92 L 478,90 L 480,122 L 458,124 Z",
    labelX: 468,
    labelY: 109,
    frameworkIds: ["UK_AI_GOVERNANCE"],
  },
  {
    id: "EU",
    names: { en: "European Union", es: "Unión Europea", fr: "Union européenne", de: "Europäische Union" },
    path: "M 484,84 L 560,78 L 568,144 L 484,148 Z",
    labelX: 526,
    labelY: 114,
    frameworkIds: ["EU_AI_ACT", "COE_AI_CONVENTION", "REF_GDPR_ART22"],
  },
  {
    id: "ES",
    names: { en: "Spain", es: "España", fr: "Espagne", de: "Spanien" },
    path: "M 460,136 L 492,136 L 490,158 L 460,158 Z",
    labelX: 475,
    labelY: 150,
    frameworkIds: ["REF_SPAIN_AESIA", "EU_AI_ACT"],
  },
  {
    id: "CH",
    names: { en: "Switzerland", es: "Suiza", fr: "Suisse", de: "Schweiz" },
    path: "M 500,124 L 518,124 L 518,136 L 500,136 Z",
    labelX: 509,
    labelY: 132,
    frameworkIds: ["REF_SWITZERLAND_AI"],
  },
  {
    id: "IT",
    names: { en: "Italy", es: "Italia", fr: "Italie", de: "Italien" },
    path: "M 516,136 L 538,136 L 544,164 L 522,164 Z",
    labelX: 530,
    labelY: 152,
    frameworkIds: ["REF_ITALY_AI_LAW", "EU_AI_ACT"],
  },
  {
    id: "NG",
    names: { en: "Nigeria", es: "Nigeria", fr: "Nigeria", de: "Nigeria" },
    path: "M 494,216 L 524,216 L 526,244 L 496,246 Z",
    labelX: 510,
    labelY: 233,
    frameworkIds: ["REF_NIGERIA_NAIS", "AU_CONTINENTAL_AI"],
  },
  {
    id: "RW",
    names: { en: "Rwanda", es: "Ruanda", fr: "Rwanda", de: "Ruanda" },
    path: "M 556,252 L 572,252 L 572,268 L 556,268 Z",
    labelX: 564,
    labelY: 262,
    frameworkIds: ["REF_RWANDA_AI_POLICY", "AU_CONTINENTAL_AI"],
  },
  {
    id: "KE",
    names: { en: "Kenya", es: "Kenia", fr: "Kenya", de: "Kenia" },
    path: "M 574,242 L 600,242 L 600,272 L 574,272 Z",
    labelX: 587,
    labelY: 260,
    frameworkIds: ["REF_KENYA_AI_STRATEGY", "AU_CONTINENTAL_AI"],
  },
  {
    id: "ZA",
    names: { en: "South Africa", es: "Sudáfrica", fr: "Afrique du Sud", de: "Südafrika" },
    path: "M 514,344 L 564,342 L 556,386 L 516,384 Z",
    labelX: 538,
    labelY: 368,
    frameworkIds: ["REF_SOUTH_AFRICA_AI_POLICY", "AU_CONTINENTAL_AI"],
  },
  {
    id: "IN",
    names: { en: "India", es: "India", fr: "Inde", de: "Indien" },
    path: "M 678,176 L 732,176 L 718,242 L 692,242 Z",
    labelX: 705,
    labelY: 210,
    frameworkIds: ["INDIA_DPDP_AI"],
  },
  {
    id: "CN",
    names: { en: "China", es: "China", fr: "Chine", de: "China" },
    path: "M 718,120 L 832,116 L 838,194 L 748,198 L 716,166 Z",
    labelX: 780,
    labelY: 160,
    frameworkIds: ["CHINA_AI_REGULATIONS"],
  },
  {
    id: "KR",
    names: { en: "South Korea", es: "Corea del Sur", fr: "Corée du Sud", de: "Südkorea" },
    path: "M 844,142 L 864,142 L 864,168 L 844,168 Z",
    labelX: 854,
    labelY: 158,
    frameworkIds: ["KOREA_AI_BASIC_ACT"],
  },
  {
    id: "JP",
    names: { en: "Japan", es: "Japón", fr: "Japon", de: "Japan" },
    path: "M 874,128 L 904,124 L 900,174 L 872,174 Z",
    labelX: 888,
    labelY: 154,
    frameworkIds: ["JAPAN_AI_ACT"],
  },
  {
    id: "TW",
    names: { en: "Taiwan", es: "Taiwán", fr: "Taïwan", de: "Taiwan" },
    path: "M 838,192 L 854,192 L 854,212 L 838,212 Z",
    labelX: 846,
    labelY: 205,
    frameworkIds: ["REF_TAIWAN_AI_BASIC_ACT"],
  },
  {
    id: "SG",
    names: { en: "Singapore / ASEAN", es: "Singapur / ASEAN", fr: "Singapour / ASEAN", de: "Singapur / ASEAN" },
    path: "M 776,246 L 808,246 L 808,270 L 776,270 Z",
    labelX: 792,
    labelY: 261,
    frameworkIds: ["SINGAPORE_AI_GOVERNANCE", "REF_ASEAN_AI_GUIDE"],
  },
  {
    id: "AU",
    names: { en: "Australia", es: "Australia", fr: "Australie", de: "Australien" },
    path: "M 800,312 L 892,308 L 910,370 L 856,390 L 800,362 Z",
    labelX: 854,
    labelY: 350,
    frameworkIds: ["REF_AUSTRALIA_AI_SAFETY"],
  },
  {
    id: "NZ",
    names: { en: "New Zealand", es: "Nueva Zelanda", fr: "Nouvelle-Zélande", de: "Neuseeland" },
    path: "M 928,374 L 954,368 L 950,412 L 924,412 Z",
    labelX: 940,
    labelY: 394,
    frameworkIds: ["REF_NZ_ALGORITHM_CHARTER"],
  },
  {
    id: "INTL",
    names: {
      en: "International & Continental",
      es: "Internacional y continental",
      fr: "International et continental",
      de: "International und kontinental",
    },
    frameworkIds: [
      "IEEE_7000_SERIES",
      "ISO_IEC_42001",
      "COE_AI_CONVENTION",
      "AU_CONTINENTAL_AI",
      "REF_UNESCO_AI_ETHICS",
      "REF_OECD_AI_PRINCIPLES",
      "REF_UNGA_AI_RES",
      "REF_G7_HIROSHIMA",
    ],
  },
];

export class WorldMapDashboardComponent {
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
    appStore.subscribeSelector(
      (state) => ({
        availableFrameworks: state.availableFrameworks,
        referenceFrameworks: state.referenceFrameworks,
        selectedMapTerritory: state.selectedMapTerritory,
        errorMessage: state.errorMessage,
        isLoading: state.isLoading,
        language: state.language,
      }),
      (slice) => {
        this.render(
          slice.availableFrameworks,
          slice.referenceFrameworks,
          slice.selectedMapTerritory,
          slice.errorMessage,
          slice.isLoading,
          slice.language,
        );
      },
    );
  }

  private buildUnifiedIndex(
    available: FrameworkInfo[],
    reference: ReferenceFrameworkInfo[],
    lang: Language,
  ): Map<string, UnifiedLawEntry> {
    const map = new Map<string, UnifiedLawEntry>();
    for (const raw of available) {
      const f = localizeFrameworkInfo(raw, lang);
      map.set(f.id, {
        id: f.id,
        name: f.name,
        jurisdiction: f.jurisdiction,
        binding_level: f.binding_level,
        isExecutable: true,
        description: f.focus_areas.join(" · "),
        documentUrl: f.document_url,
      });
    }
    for (const raw of reference) {
      const r = localizeReferenceFramework(raw, lang);
      map.set(r.id, {
        id: r.id,
        name: r.name,
        jurisdiction: r.jurisdiction,
        binding_level: r.binding_level,
        isExecutable: false,
        year: r.year,
        description: r.summary,
        officialReference: r.official_reference,
        documentUrl: r.document_url,
      });
    }
    return map;
  }

  private resolveTerritoryBinding(
    territory: TerritoryDef,
    index: Map<string, UnifiedLawEntry>,
  ): BindingLevel | null {
    let best: BindingLevel | null = null;
    for (const id of territory.frameworkIds) {
      const entry = index.get(id);
      if (!entry) continue;
      if (!best || BINDING_PRIORITY[entry.binding_level] > BINDING_PRIORITY[best]) {
        best = entry.binding_level;
      }
    }
    return best;
  }

  private render(
    available: FrameworkInfo[],
    reference: ReferenceFrameworkInfo[],
    selectedTerritoryId: string | null,
    errorMessage: string | null,
    isLoading: boolean,
    lang: Language,
  ): void {
    const unified = this.buildUnifiedIndex(available, reference, lang);
    const allEntries = Array.from(unified.values());

    const totalCount = allEntries.length;
    const bindingCount = allEntries.filter((e) => e.binding_level === "LEGALLY_BINDING").length;
    const proposedCount = allEntries.filter((e) => e.binding_level === "PROPOSED_LEGISLATION").length;
    const voluntaryCount = allEntries.filter((e) => e.binding_level === "VOLUNTARY_STANDARD").length;

    const selectedTerritory = selectedTerritoryId
      ? TERRITORIES.find((t) => t.id === selectedTerritoryId) ?? null
      : null;

    const displayedEntries: UnifiedLawEntry[] = selectedTerritory
      ? selectedTerritory.frameworkIds
          .map((id) => unified.get(id))
          .filter((e): e is UnifiedLawEntry => Boolean(e))
      : allEntries;

    const mapPathsHtml = TERRITORIES.filter((t) => Boolean(t.path))
      .map((t) => {
        const binding = this.resolveTerritoryBinding(t, unified);
        const isSelected = t.id === selectedTerritoryId;
        const label = t.names[lang] ?? t.names.en;
        const count = t.frameworkIds.filter((id) => unified.has(id)).length;
        const bindingClass = binding ? `world-country-${binding.toLowerCase()}` : "world-country-empty";
        const ariaLabel = `${label} (${count})`;

        return `
          <g
            class="world-territory-group ${isSelected ? "selected" : ""}"
            data-territory="${t.id}"
            role="button"
            tabindex="0"
            aria-pressed="${isSelected ? "true" : "false"}"
            aria-label="${escapeHtml(ariaLabel)}"
          >
            <path class="world-country-path ${bindingClass} ${isSelected ? "selected" : ""}" d="${t.path}" />
            ${
              t.labelX !== undefined && t.labelY !== undefined
                ? `<text class="world-country-code" x="${t.labelX}" y="${t.labelY}" text-anchor="middle">${t.id}</text>`
                : ""
            }
            <title>${escapeHtml(ariaLabel)}</title>
          </g>
        `;
      })
      .join("");

    const intlSelected = selectedTerritoryId === "INTL";
    const intlCount =
      TERRITORIES.find((t) => t.id === "INTL")?.frameworkIds.filter((id) => unified.has(id)).length ?? 0;

    this.container.innerHTML = `
      <section class="surface-card world-dashboard ${isLoading ? "is-loading" : ""}" aria-busy="${isLoading ? "true" : "false"}">
        ${
          errorMessage
            ? `
          <div class="alert-error" role="alert" aria-live="assertive">
            <span><strong>${getTranslation("errorTitle", lang)}:</strong> ${escapeHtml(errorMessage)}</span>
            <button type="button" id="btn-retry-map" class="btn-secondary" ${isLoading ? "disabled" : ""}>${getTranslation("retryButtonText", lang)}</button>
          </div>`
            : ""
        }

        <!-- EN: Dashboard Hero Header | ES: Cabecera Principal del Dashboard -->
        <header class="world-hero-row">
          <div class="view-header">
            <h2 class="view-title">${getTranslation("mapDashboardTitle", lang)}</h2>
            <p class="view-subtitle">${getTranslation("mapDashboardSubtitle", lang)}</p>
          </div>
          <button type="button" id="btn-start-simulator" class="btn-primary">
            ${getTranslation("startSimulatorBtn", lang)}
          </button>
        </header>

        <!-- EN: Global Legislation KPIs | ES: Indicadores Globales de Legislacion -->
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-label">${getTranslation("kpiTotalFrameworks", lang)}</span>
            <strong class="kpi-value tabular-num">${totalCount}</strong>
          </div>
          <div class="kpi-card kpi-binding">
            <span class="kpi-label">${getTranslation("kpiBindingLaws", lang)}</span>
            <strong class="kpi-value tabular-num">${bindingCount}</strong>
          </div>
          <div class="kpi-card kpi-proposed">
            <span class="kpi-label">${getTranslation("kpiProposedBills", lang)}</span>
            <strong class="kpi-value tabular-num">${proposedCount}</strong>
          </div>
          <div class="kpi-card kpi-voluntary">
            <span class="kpi-label">${getTranslation("kpiVoluntaryStandards", lang)}</span>
            <strong class="kpi-value tabular-num">${voluntaryCount}</strong>
          </div>
        </div>

        <!-- EN: Interactive World Map | ES: Mapa Mundial Interactivo -->
        <div class="world-map-card">
          <div class="world-map-toolbar">
            <div class="world-legend" aria-label="Map legend">
              <span class="legend-item"><span class="legend-swatch swatch-binding"></span>${getTranslation("mapLegendBinding", lang)}</span>
              <span class="legend-item"><span class="legend-swatch swatch-proposed"></span>${getTranslation("mapLegendProposed", lang)}</span>
              <span class="legend-item"><span class="legend-swatch swatch-voluntary"></span>${getTranslation("mapLegendVoluntary", lang)}</span>
              <span class="legend-item"><span class="legend-swatch swatch-empty"></span>${getTranslation("mapLegendUncovered", lang)}</span>
            </div>
            ${
              selectedTerritory
                ? `<button type="button" id="btn-clear-territory" class="btn-chip">${getTranslation("mapClearSelection", lang)}</button>`
                : ""
            }
          </div>

          <div class="world-svg-stage">
            <svg
              class="world-map-svg"
              viewBox="0 0 1000 450"
              role="img"
              aria-label="${escapeHtml(getTranslation("mapDashboardTitle", lang))}"
            >
              <g class="world-backdrop" aria-hidden="true">
                ${BACKDROP_LANDMASSES.map((d) => `<path class="world-backdrop-path" d="${d}" />`).join("")}
              </g>
              <g class="world-territories">
                ${mapPathsHtml}
              </g>
            </svg>
          </div>

          <div class="world-map-footer">
            <span class="world-map-hint">${getTranslation("mapHintSelect", lang)}</span>
            <button
              type="button"
              class="btn-chip intl-strip-btn ${intlSelected ? "active" : ""}"
              data-territory="INTL"
              aria-pressed="${intlSelected ? "true" : "false"}"
            >
              ${getTranslation("internationalInstrumentsLabel", lang)} (${intlCount})
            </button>
          </div>
        </div>

        <!-- EN: Active Legislation Drawer / Cards | ES: Panel de Legislacion del Territorio Seleccionado -->
        <div class="section-block">
          <div class="framework-toolbar">
            <div>
              <h3 class="section-heading">
                ${
                  selectedTerritory
                    ? escapeHtml(selectedTerritory.names[lang] ?? selectedTerritory.names.en)
                    : getTranslation("kpiTotalFrameworks", lang)
                }
                <span class="meta-chip tabular-num">${displayedEntries.length}</span>
              </h3>
            </div>
          </div>

          <div class="world-laws-grid">
            ${displayedEntries
              .map(
                (entry) => `
              <article class="reg-card world-law-card">
                <div class="framework-card-top">
                  <strong class="reg-card-title">${escapeHtml(entry.name)}</strong>
                  <span class="meta-chip binding-chip binding-${escapeHtml(entry.binding_level.toLowerCase())}">
                    ${getTranslation(BINDING_LABEL[entry.binding_level], lang)}
                  </span>
                </div>
                <div class="framework-card-meta">
                  <span class="meta-chip">${escapeHtml(entry.jurisdiction)}</span>
                  ${entry.year ? `<span class="meta-chip tabular-num">${escapeHtml(entry.year)}</span>` : ""}
                  <span class="meta-chip ${entry.isExecutable ? "meta-chip-accent" : ""}">
                    ${entry.isExecutable ? getTranslation("executableBadge", lang) : getTranslation("referenceBadge", lang)}
                  </span>
                </div>
                <p class="reg-card-body">${escapeHtml(entry.description)}</p>
                ${
                  entry.officialReference
                    ? `<span class="reference-item-source">${getTranslation("officialReferenceLabel", lang)}: ${escapeHtml(entry.officialReference)}</span>`
                    : ""
                }
                <div class="world-law-action">
                  ${
                    isSafeHttpsUrl(entry.documentUrl)
                      ? `<a href="${escapeHtml(entry.documentUrl)}" target="_blank" rel="noopener noreferrer" class="btn-chip btn-doc-link">${getTranslation("officialDocumentLinkText", lang)}</a>`
                      : ""
                  }
                  ${
                    entry.isExecutable
                      ? `<button type="button" class="btn-chip btn-sim-fw" data-fw-id="${escapeHtml(entry.id)}">${getTranslation("simulateWithFrameworkBtn", lang)}</button>`
                      : ""
                  }
                </div>
              </article>`,
              )
              .join("")}
          </div>
        </div>
      </section>
    `;

    this.attachListeners(selectedTerritoryId);
  }

  private attachListeners(selectedTerritoryId: string | null): void {
    this.container.querySelector<HTMLButtonElement>("#btn-start-simulator")?.addEventListener("click", () => {
      actions.setActiveStep(1);
    });

    this.container.querySelector<HTMLButtonElement>("#btn-clear-territory")?.addEventListener("click", () => {
      actions.setSelectedMapTerritory(null);
    });

    this.container.querySelector<HTMLButtonElement>("#btn-retry-map")?.addEventListener("click", async () => {
      await actions.retryLastOperation();
    });

    this.container.querySelectorAll<Element>("[data-territory]").forEach((el) => {
      const toggleTerritory = (): void => {
        const id = el.getAttribute("data-territory");
        if (!id) return;
        actions.setSelectedMapTerritory(id === selectedTerritoryId ? null : id);
      };
      el.addEventListener("click", toggleTerritory);
      el.addEventListener("keydown", (event: Event) => {
        const kb = event as KeyboardEvent;
        if (kb.key === "Enter" || kb.key === " ") {
          kb.preventDefault();
          toggleTerritory();
        }
      });
    });

    this.container.querySelectorAll<HTMLButtonElement>(".btn-sim-fw").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fwId = btn.getAttribute("data-fw-id");
        if (fwId) actions.openSimulatorWithFramework(fwId);
      });
    });
  }
}
