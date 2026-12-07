import { test, expect } from "@playwright/test";

test.use({ baseURL: "http://localhost:5173" });

test("full user journey", async ({ page }) => {
  await page.goto("/login");
  await expect(page).toHaveTitle(/Smart Grocery/);

  await page.click('text=Register');
  await expect(page).toHaveURL("/register");

  await page.fill('input[name="name"]', "E2E User");
  await page.fill('input[name="email"]', "e2e@example.com");
  await page.fill('input[name="password"]', "Password123!");
  await page.fill('input[name="confirmPassword"]', "Password123!");
  await page.click('button:has-text("Create Account")');

  await expect(page).toHaveURL("/dashboard");
  await expect(page.locator("text=Dashboard")).toBeVisible();

  await page.click('text=Add Grocery');
  await expect(page).toHaveURL("/inventory/add");
  await page.fill('input[placeholder="Product name"]', "Rice");
  await page.click('button:has-text("Save Product")');

  await page.click('text=Dashboard');
  await page.click('text=Logout');
  await expect(page).toHaveURL("/login");
});
