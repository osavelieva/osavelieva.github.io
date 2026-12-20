import { expect, test } from "@playwright/test";

const socialImage = "https://osavelieva.github.io/social-preview.png";
const socialImageAlt = "Olena Savelieva – Senior Frontend Developer";

test("prerendered home includes social preview metadata and a 1200×630 PNG", async ({
  request,
}) => {
  const response = await request.get("/");
  expect(response.ok()).toBe(true);

  const html = await response.text();
  const metaTags = html.match(/<meta\b[^>]*>/g) ?? [];
  const expectedMetadata = [
    ["property", "og:site_name", "Olena Savelieva"],
    ["property", "og:image", socialImage],
    ["property", "og:image:type", "image/png"],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["property", "og:image:alt", socialImageAlt],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:image", socialImage],
    ["name", "twitter:image:alt", socialImageAlt],
  ] as const;

  for (const [attribute, name, content] of expectedMetadata) {
    const tag = metaTags.find((candidate) => candidate.includes(`${attribute}="${name}"`));
    expect(tag, `${name} should exist before hydration`).toBeDefined();
    expect(tag).toContain(`content="${content}"`);
  }

  const imageResponse = await request.get("/social-preview.png");
  expect(imageResponse.ok()).toBe(true);
  expect(imageResponse.headers()["content-type"]).toBe("image/png");

  const png = await imageResponse.body();
  expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
});

test("prerendered home includes ProfilePage structured data", async ({ request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBe(true);

  const html = await response.text();
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) throw new Error("Expected JSON-LD before hydration");

  const data: unknown = JSON.parse(match[1]);
  expect(data).toMatchObject({
    "@type": "ProfilePage",
    url: "https://osavelieva.github.io/",
    mainEntity: {
      "@type": "Person",
      name: "Olena Savelieva",
      jobTitle: "Senior Frontend Developer",
      sameAs: ["https://www.linkedin.com/in/osavelieva"],
    },
  });
});

test("robots.txt and sitemap.xml use the canonical site URL", async ({ request }) => {
  const robotsResponse = await request.get("/robots.txt");
  expect(robotsResponse.ok()).toBe(true);
  const robots = await robotsResponse.text();
  expect(robots).toContain("User-agent: *");
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("Sitemap: https://osavelieva.github.io/sitemap.xml");

  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  expect(sitemap).toContain("<loc>https://osavelieva.github.io/</loc>");
});

test("site fonts are self-hosted", async ({ page }) => {
  const fontRequests: string[] = [];
  page.on("request", (request) => {
    if (/\.woff2?(?:\?|$)/.test(request.url())) fontRequests.push(request.url());
  });

  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));

  expect(fontRequests.length).toBeGreaterThan(0);
  for (const url of fontRequests) {
    expect(new URL(url).origin).toBe(new URL(page.url()).origin);
  }
  expect(await page.evaluate(() => document.fonts.check('16px "Poppins"'))).toBe(true);
  expect(await page.evaluate(() => document.fonts.check('16px "Roboto Mono"'))).toBe(true);
  expect(await page.content()).not.toContain("fonts.googleapis.com");
  expect(await page.content()).not.toContain("fonts.gstatic.com");
});
