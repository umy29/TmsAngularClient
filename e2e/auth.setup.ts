import { test as setup, expect } from "@playwright/test";
import * as fs from "fs";

setup("authenticate as admin", async ({ page }) => {
  await page.goto("/login");

  await page.getByLabel(/email|username/i).fill(
    process.env["TMS_ADMIN_EMAIL"] ?? "jwt.test@cotbe.edu.et"
  );
  await page.getByLabel("Password").fill(
    process.env["TMS_ADMIN_PASS"] ?? "SecurePass123!"
  );
  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(
    page.getByRole("heading", { name: /welcome|dashboard|liya/i })
  ).toBeVisible({ timeout: 10000 });

  fs.mkdirSync("playwright/.auth", { recursive: true });
  await page.context().storageState({ path: "playwright/.auth/admin.json" });
});
