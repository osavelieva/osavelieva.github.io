import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const MODES = {
  light: { theme: "light", a11y: {} },
  dark: { theme: "dark", a11y: {} },
  "contrast light": { theme: "light", a11y: { contrast: true } },
  "contrast dark": { theme: "dark", a11y: { contrast: true } },
  "large text, easy reading, large targets": {
    theme: "light",
    a11y: { text: 3, easyReading: true, largeTargets: true },
  },
} as const;

async function setMode(page: Page, mode: keyof typeof MODES) {
  const { theme, a11y } = MODES[mode];
  await page.addInitScript(
    ([storedTheme, storedA11y]) => {
      localStorage.setItem("olena-cv-theme", storedTheme);
      localStorage.setItem("olena-cv-a11y", storedA11y);
    },
    [theme, JSON.stringify(a11y)],
  );
}

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();

  const summary = violations.map(
    (violation) =>
      `${violation.id} (${violation.impact}, ${violation.nodes.length}): ${violation.help}\n` +
      violation.nodes
        .map((node) => `  ${node.target.join(" ")}\n  ${node.failureSummary}`)
        .join("\n"),
  );
  expect(summary, summary.join("\n\n")).toEqual([]);
}

for (const mode of Object.keys(MODES).filter(
  (candidate): candidate is keyof typeof MODES => candidate in MODES,
)) {
  test(`axe: home in ${mode} mode`, async ({ page }) => {
    await setMode(page, mode);
    await page.goto("/");
    await expect(page.locator("main h1")).toBeVisible();
    await expectNoViolations(page);
  });
}

test("axe: accessibility and theme menus when open", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Accessibility", exact: true }).click();
  await expect(page.getByRole("switch").first()).toBeVisible();
  await expectNoViolations(page);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByRole("button", { name: "Choose color theme" }).click();
  await expect(page.getByRole("menu")).toBeVisible();
  await expectNoViolations(page);
});

test("axe: all earlier roles expanded", async ({ page }) => {
  await page.goto("/");

  for (const company of ["Studytube", "FundedByMe", "EchoStar Corporation", "MobiDev", "XPANN"]) {
    const trigger = page.getByRole("button").filter({ hasText: company });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  }

  await expectNoViolations(page);
});
