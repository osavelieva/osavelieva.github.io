import { expect, test, type Page } from "@playwright/test";

async function readMotionStyles(page: Page) {
  return page.evaluate(() => {
    const button = document.querySelector("button");
    if (!button) throw new Error("Expected a button on the page");

    const duration = getComputedStyle(button).transitionDuration.split(",")[0].trim();
    const transitionMilliseconds = duration.endsWith("ms")
      ? Number.parseFloat(duration)
      : Number.parseFloat(duration) * 1000;

    return {
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      transitionMilliseconds,
    };
  });
}

test.describe("keyboard navigation", () => {
  test.skip(({ isMobile }) => isMobile, "Keyboard flows are desktop-only");

  test("skip link is the first stop and focuses the main content", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toBeAttached();
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("accessibility menu supports keyboard input and Escape returns focus", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", {
      name: "Accessibility",
      exact: true,
    });
    await trigger.focus();
    await page.keyboard.press("Enter");

    const contrast = page.getByRole("switch", { name: /High contrast/ });
    await contrast.focus();
    await page.keyboard.press("Space");
    await expect(page.locator("html")).toHaveClass(/\bcontrast\b/);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  });
});

test.describe("accessibility settings", () => {
  test.skip(({ isMobile }) => isMobile, "Covered on desktop");

  test("text size scales the page, persists, and resets", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Accessibility", exact: true }).click();
    await page.getByRole("button", { name: "Larger text" }).click();
    await page.getByRole("button", { name: "Larger text" }).click();

    const rootFontSize = () =>
      page.evaluate(() => getComputedStyle(document.documentElement).fontSize);
    expect(await rootFontSize()).toBe("20.8px");
    await page.reload();
    expect(await rootFontSize()).toBe("20.8px");

    await page.getByRole("button", { name: "Accessibility", exact: true }).click();
    await page.getByRole("button", { name: "Reset to default" }).click();
    expect(await rootFontSize()).toBe("16px");
  });

  test("device preferences enable contrast and reduced motion by default", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce", contrast: "more" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/\bcontrast\b/);
    await expect(page.locator("html")).toHaveClass(/\breduce-motion\b/);

    const reducedStyles = await readMotionStyles(page);
    expect(reducedStyles.scrollBehavior).toBe("auto");
    expect(reducedStyles.transitionMilliseconds).toBeLessThan(0.02);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator("html")).not.toHaveClass(/\breduce-motion\b/);
    const fullMotionStyles = await readMotionStyles(page);
    expect(fullMotionStyles.scrollBehavior).toBe("smooth");
    expect(fullMotionStyles.transitionMilliseconds).toBeGreaterThan(1);
  });

  test("manual reduced motion disables scrolling and decorative rotation and persists", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");

    const logoLink = page.locator('a[href="#top"]').first();
    const logoMark = page.locator('[data-slot="site-logo-mark"]');
    await logoLink.hover();
    await expect(logoMark).toHaveCSS("rotate", "-3deg");

    await page.getByRole("button", { name: "Accessibility", exact: true }).click();
    await page.getByRole("switch", { name: /Reduce motion/ }).click();

    await expect(page.locator("html")).toHaveClass(/\breduce-motion\b/);
    await expect(page.locator("html")).toHaveAttribute("data-motion-preference", "reduce");
    const reducedStyles = await readMotionStyles(page);
    expect(reducedStyles.scrollBehavior).toBe("auto");
    expect(reducedStyles.transitionMilliseconds).toBeLessThan(0.02);

    await page.keyboard.press("Escape");
    await logoLink.hover();
    await page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => resolve());
          });
        }),
    );
    await expect(logoMark).toHaveCSS("rotate", "none");

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/\breduce-motion\b/);
    await expect(page.locator("html")).toHaveAttribute("data-motion-preference", "reduce");
    expect((await readMotionStyles(page)).scrollBehavior).toBe("auto");
  });

  test("an explicit choice overrides the device preference and reset restores it", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: "Accessibility", exact: true }).click();
    await page.getByRole("switch", { name: /Reduce motion/ }).click();

    await expect(page.locator("html")).not.toHaveClass(/\breduce-motion\b/);
    await expect(page.locator("html")).toHaveAttribute("data-motion-preference", "no-preference");
    const fullMotionStyles = await readMotionStyles(page);
    expect(fullMotionStyles.scrollBehavior).toBe("smooth");
    expect(fullMotionStyles.transitionMilliseconds).toBeGreaterThan(1);

    await page.reload();
    await expect(page.locator("html")).not.toHaveClass(/\breduce-motion\b/);
    await expect(page.locator("html")).toHaveAttribute("data-motion-preference", "no-preference");
    expect((await readMotionStyles(page)).scrollBehavior).toBe("smooth");

    await page.getByRole("button", { name: "Accessibility", exact: true }).click();
    await page.getByRole("button", { name: "Reset to default" }).click();
    await expect(page.locator("html")).toHaveClass(/\breduce-motion\b/);
    expect(await page.locator("html").getAttribute("data-motion-preference")).toBeNull();
    expect((await readMotionStyles(page)).scrollBehavior).toBe("auto");
  });

  test("an explicit motion choice applies when storage is unavailable", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException("Storage unavailable", "QuotaExceededError");
      };
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Accessibility", exact: true }).click();
    await page.getByRole("switch", { name: /Reduce motion/ }).click();

    await expect(page.locator("html")).not.toHaveClass(/\breduce-motion\b/);
    await expect(page.locator("html")).toHaveAttribute("data-motion-preference", "no-preference");
    const fullMotionStyles = await readMotionStyles(page);
    expect(fullMotionStyles.scrollBehavior).toBe("smooth");
    expect(fullMotionStyles.transitionMilliseconds).toBeGreaterThan(1);
  });

  test("reading and target preferences persist together", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Accessibility", exact: true }).click();
    await page.getByRole("switch", { name: /Easier reading/ }).click();
    await page.getByRole("switch", { name: /Larger buttons/ }).click();
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/\beasy-read\b/);
    await expect(page.locator("html")).toHaveClass(/\blarge-targets\b/);
  });
});

test("theme choices persist and System follows the device", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Choose color theme" }).click();
  await page.getByRole("menuitemradio", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);

  await page.getByRole("button", { name: "Choose color theme" }).click();
  await page.getByRole("menuitemradio", { name: "System" }).click();
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
});

test("earlier roles open and close with matching ARIA state", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button").filter({ hasText: "Studytube" });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByText("Maintained and extended multiple web apps", {
      exact: false,
    }),
  ).toBeVisible();
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(
    page.getByText("Maintained and extended multiple web apps", {
      exact: false,
    }),
  ).toBeHidden();
});

test("large text and controls do not cause horizontal overflow", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "olena-cv-a11y",
      JSON.stringify({ text: 3, easyReading: true, largeTargets: true }),
    );
  });
  await page.goto("/");
  await expect(page.locator("main h1")).toBeVisible();

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(hasOverflow).toBe(false);

  await page.getByRole("button", { name: "Accessibility", exact: true }).click();
  const popover = await page.getByRole("dialog").boundingBox();
  const viewport = page.viewportSize();
  expect(popover).not.toBeNull();
  expect(viewport).not.toBeNull();
  expect(popover!.x).toBeGreaterThanOrEqual(0);
  expect(popover!.x + popover!.width).toBeLessThanOrEqual(viewport!.width);
});

test("interactive controls use a pointer cursor on hover", async ({ page, isMobile }) => {
  test.skip(isMobile, "Hover cursors apply to hover-capable devices");
  await page.goto("/");

  const pageControls = [
    page.locator('a[href="#top"]').first(),
    page.getByRole("button", { name: "Accessibility", exact: true }),
    page.getByRole("button").filter({ hasText: "Studytube" }),
  ];
  for (const control of pageControls) {
    await control.hover();
    await expect(control).toHaveCSS("cursor", "pointer");
  }

  await page.getByRole("button", { name: "Accessibility", exact: true }).click();
  const accessibilityControls = [
    page.getByRole("button", { name: "Larger text" }),
    page.getByRole("switch", { name: /High contrast/ }),
    page.locator("label[for]").first(),
    page.getByRole("button", { name: "Reset to default" }),
  ];
  for (const control of accessibilityControls) {
    await control.hover();
    await expect(control).toHaveCSS("cursor", "pointer");
  }

  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Choose color theme" }).click();
  const darkOption = page.getByRole("menuitemradio", { name: "Dark" });
  await darkOption.hover();
  await expect(darkOption).toHaveCSS("cursor", "pointer");
});

for (const theme of ["light", "dark"] as const) {
  test(`accessibility trigger keeps ${theme} high-contrast colors on hover`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Hover colors apply to hover-capable devices");
    await page.addInitScript((selectedTheme) => {
      localStorage.setItem("olena-cv-theme", selectedTheme);
      localStorage.setItem("olena-cv-a11y", JSON.stringify({ contrast: true }));
    }, theme);
    await page.goto("/");

    const trigger = page.getByRole("button", {
      name: "Accessibility",
      exact: true,
    });
    await trigger.hover();
    await expect(trigger).toHaveCSS(
      "background-color",
      theme === "light" ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)",
    );
    await expect(trigger).toHaveCSS(
      "color",
      theme === "light" ? "rgb(0, 0, 0)" : "rgb(255, 255, 255)",
    );
  });
}

test("manifest, frog icon, and downloadable CV are served", async ({ page }) => {
  for (const path of [
    "/site.webmanifest",
    "/icons/frog-192.png",
    "/Olena_Savelieva_Senior_Frontend_CV_20260920.pdf",
  ]) {
    const response = await page.request.get(path);
    expect(response.status(), path).toBe(200);
  }
});
