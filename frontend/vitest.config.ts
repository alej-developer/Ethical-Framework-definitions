// EN: Vitest configuration running unit and DOM component tests in jsdom | ES: Configuracion de Vitest que ejecuta pruebas unitarias y de componentes DOM en jsdom

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["src/__tests__/**/*.test.ts"],
  },
});
