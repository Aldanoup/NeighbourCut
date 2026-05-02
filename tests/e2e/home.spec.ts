import { expect, test } from "@playwright/test";
import { businessConfig } from "../../src/lib/business";

test("homepage loads with the primary positioning", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/NeighbourCut/);
  await expect(
    page.getByRole("heading", { name: "Premium lawn cutting in Mississauga" })
  ).toBeVisible();
  await expect(page.getByText(businessConfig.hero.summary)).toBeVisible();
  await expect(page.getByTestId("hero-phone-cta")).toHaveAttribute(
    "href",
    businessConfig.phone.href
  );
  await expect(page.getByLabel("Work photo preview")).toBeVisible();
  await expect(page.getByRole("heading", { name: businessConfig.about.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Careful Work" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Clean Finish" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Local Route Focus" })).toBeVisible();
  await expect(page.getByRole("heading", { name: businessConfig.serviceArea.title })).toBeVisible();
  await expect(page.getByLabel(businessConfig.serviceArea.visualLabel)).toBeVisible();
  await expect(page.getByText(businessConfig.serviceArea.privacyNote)).toBeVisible();
});

test("quote form validation errors appear", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Send quote request" }).click();

  await expect(page.getByText("Name is required")).toBeVisible();
  await expect(page.getByText("Phone number is required")).toBeVisible();
  await expect(page.getByText("Enter a valid email")).toBeVisible();
  await expect(page.getByText("Address is required")).toBeVisible();
  await expect(page.getByText("Enter a valid Canadian postal code")).toBeVisible();
});

test("successful mocked quote submission flow", async ({ page }) => {
  await page.route("**/api/quote", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        message: "Thanks - your quote request was sent. I will review it and reply with pricing.",
        quoteId: "quote-123",
        estimate: "Starting estimate: $80-$100"
      })
    });
  });

  await page.goto("/");
  await page.getByLabel("Name").fill("Alex Homeowner");
  await page.getByLabel("Phone").fill("416-555-0199");
  await page.getByLabel("Email").fill("alex@example.com");
  await page.getByLabel("Address").fill("123 Meadowvale Drive");
  await page.getByLabel("Postal code").fill("L5N 1A1");
  await page.getByLabel("Lawn size").selectOption("medium");
  await page.getByLabel("Frequency").selectOption("biweekly");
  await page.getByLabel("Grass condition").selectOption("maintained");
  await page.getByLabel("Bagging required").selectOption("no");
  await page.getByLabel("Light cleanup required").selectOption("no");
  await page.getByLabel("Gate access").selectOption("yes");
  await page.getByLabel("Notes").fill("Back gate is on the left.");
  await page.getByRole("button", { name: "Send quote request" }).click();

  await expect(page.getByText("Thanks - your quote request was sent")).toBeVisible();
});

test("mobile viewport renders the primary CTA", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByTestId("hero-primary-cta")).toBeVisible();
});
