/** EN: Minimalist header component with 4-language formal switcher (EN / ES / FR / DE) and architecture status badge. | ES: Componente de cabecera minimalista con selector formal de 4 idiomas (EN / ES / FR / DE) y distintivo de arquitectura. */

import { getTranslation } from "../i18n/translations.ts";
import { actions, appStore } from "../state/store.ts";
import { Language } from "../types/index.ts";

const SUPPORTED_LANGUAGES: { code: Language; label: string; ariaName: string }[] = [
  { code: "en", label: "EN", ariaName: "English" },
  { code: "es", label: "ES", ariaName: "Español" },
  { code: "fr", label: "FR", ariaName: "Français" },
  { code: "de", label: "DE", ariaName: "Deutsch" },
];

export class HeaderComponent {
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
    // EN: Subscribe to language and loading changes for dynamic header rendering | ES: Suscribirse a cambios de idioma y carga para renderizado dinamico de cabecera
    appStore.subscribeSelector(
      (state) => ({ language: state.language, isLoading: state.isLoading }),
      ({ language, isLoading }) => {
        this.render(language, isLoading);
      },
    );
  }

  private render(language: Language, isLoading = false): void {
    document.documentElement.lang = language;
    const skipLink = document.querySelector<HTMLAnchorElement>(".skip-link");
    if (skipLink) {
      skipLink.textContent = getTranslation("skipToContent", language);
    }

    const title = getTranslation("appTitle", language);
    const subtitle = getTranslation("appSubtitle", language);
    const badge = getTranslation("architectureBadge", language);
    const loadingLabel = getTranslation("loadingStatusText", language);

    this.container.innerHTML = `
      <header class="app-header" role="banner">
        <div class="header-container">
          <div class="brand-block">
            <h1 class="brand-heading">${title}</h1>
            <p class="brand-desc">${subtitle}</p>
          </div>
          <div class="header-actions">
            ${
              isLoading
                ? `<span class="loading-status-badge" role="status" aria-live="polite">${loadingLabel}</span>`
                : ""
            }
            <span class="system-status" aria-label="Architecture Status">${badge}</span>
            <div class="lang-switcher" role="group" aria-label="Language selector">
              ${SUPPORTED_LANGUAGES.map(
                (item) => `
                <button
                  type="button"
                  class="btn-lang-option ${item.code === language ? "active" : ""}"
                  data-lang="${item.code}"
                  aria-pressed="${item.code === language ? "true" : "false"}"
                  aria-label="${item.ariaName}"
                >
                  ${item.label}
                </button>`,
              ).join("")}
            </div>
          </div>
        </div>
      </header>
    `;

    this.container.querySelectorAll<HTMLButtonElement>(".btn-lang-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang") as Language | null;
        if (nextLang && nextLang !== language) {
          actions.setLanguage(nextLang);
        }
      });
    });
  }
}
