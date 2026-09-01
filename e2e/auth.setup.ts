import { test as setup } from "@playwright/test";
import * as fs from "fs";

setup("authenticate as admin", async ({ page }) => {
  await page.goto("/login");
  await page.waitForLoadState("networkidle");

  const inputs = page.locator("input");
  await inputs.nth(0).waitFor({ state: "visible", timeout: 10000 });
  await inputs.nth(0).fill("e2e.admin@cotbe.edu.et");
  await inputs.nth(1).fill("SecurePass123!");
  await page.getByRole("button", { name: "Sign In" }).click();

  await page.waitForURL(/dashboard/, { timeout: 15000 });

  fs.mkdirSync("playwright/.auth", { recursive: true });
  await page.context().storageState({ path: "playwright/.auth/admin.json" });
});