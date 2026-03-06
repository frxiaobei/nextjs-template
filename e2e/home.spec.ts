import { expect, test } from "@playwright/test";

test("home page renders template title", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /Elyfinn Next\.js Standard Template/i })).toBeVisible();
  await expect(page.getByText("Prisma ORM")).toBeVisible();
  await expect(page.getByText("Supabase")).toBeVisible();
  await expect(page.getByText("TanStack Query")).toBeVisible();
});
