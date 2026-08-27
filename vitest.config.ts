import { defineConfig } from "vitest/config";
import angular from "@analogjs/vite-plugin-angular";

export default defineConfig({
  plugins: [angular()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["src/test-setup.ts"],
    include: [
      "src/app/ui/course-card/course-card.spec.ts",
      "src/app/services/enrollment.spec.ts",
    ],
  },
});
