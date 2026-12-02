import { expect, test } from "@playwright/test";

const SLUGS = ["community-servers", "cms-dashboard", "trading-platform", "brand-identity", "material-stories"];

test.describe("routes", () => {
  test("home, resume and every case study load with one h1", async ({ page }) => {
    for (const path of ["/", "/resume", ...SLUGS.map((s) => `/work/${s}`)]) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      await expect(page.locator("h1"), path).toHaveCount(1);
      await expect(page.locator("h1"), path).toBeVisible();
    }
  });

  test("unknown and unpublished case studies are a useful 404", async ({ page }) => {
    for (const path of ["/work/not-a-project", "/work/discovery-onboarding"]) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(404);
    }
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page wandered off.");
    await expect(page.getByRole("link", { name: /Community Servers/ })).toBeVisible();
  });

  test("resume page shows the journey and links to the real PDF", async ({ page }) => {
    await page.goto("/resume");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The journey so far.");
    await expect(page.getByRole("heading", { level: 3, name: "Chief Product Officer" })).toBeAttached();
    await expect(page.getByText("Jul 2025 to Oct 2026").first()).toBeAttached();
    await expect(page.getByText("Mar 2025 to Jul 2025").first()).toBeAttached();
    await expect(page.getByText("CGPA 8.54/10.")).toBeAttached();
    await expect(page.getByRole("link", { name: /View resume PDF/ }).first()).toHaveAttribute("href", "/resume/Anshaj_Ahuja.pdf");
    await expect(page.getByRole("link", { name: /Download/ }).first()).toHaveAttribute("download", /\.pdf$/);
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Resume" })).toHaveAttribute(
      "href",
      "/resume",
    );
    const toolkit = page.locator("[aria-labelledby='toolkit-title']");
    await expect(toolkit.getByRole("heading", { level: 3, name: "Working knowledge" })).toBeAttached();
    await expect(toolkit).toContainText("Alongside the backend engineers");
  });

  test("resume PDF is served", async ({ request }) => {
    const res = await request.get("/resume/Anshaj_Ahuja.pdf");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
  });
});

test.describe("positioning", () => {
  test("hero headline, design-led roles and title", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("h1").evaluate((h) => (h.textContent ?? "").replace(/\s+/g, " ").trim());
    expect(text).toBe("Thoughtfully designed. Carefully built.");
    await expect(page).toHaveTitle("Anshaj Ahuja · Product & UI/UX Designer");
    await expect(page.locator("[data-hero-base] .sr-only").first()).toHaveText("Product Designer, UI/UX Designer, UX Engineer");
    await expect(page.locator("[data-hero-base] [data-role-cycler] [data-state='active']")).toHaveText("Product Designer");
  });

  test("platform numbers always carry their qualification", async ({ page }) => {
    for (const path of ["/", "/work/community-servers", "/resume"]) {
      await page.goto(path);
      await expect(page.getByText(/not the result of any (single|one) feature|not caused by this work alone|platform-wide, not one feature/i).first(), path).toBeAttached();
    }
  });

  test("no stale or interview-specific claims", async ({ page }) => {
    for (const path of ["/", "/work/community-servers", "/resume"]) {
      await page.goto(path);
      const text = (await page.locator("body").textContent()) ?? "";
      for (const banned of ["Windows", "Microsoft Store", "Battery Smart", "Harshit", "Product Engineer"]) {
        expect(text, `${path} mentions ${banned}`).not.toContain(banned);
      }
    }
  });

  test("how I work shows the three disciplines and recent roles", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#approach");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText("Product, design and code in one loop.");
    for (const name of ["Product", "Design", "Engineering"]) {
      await expect(section.getByRole("heading", { level: 3, name, exact: true })).toBeAttached();
    }
    await expect(section).toContainText("Chief Product Officer");
    await expect(section.getByRole("link", { name: /Full journey and resume/ })).toHaveAttribute("href", "/resume");
  });
});

test.describe("navigation", () => {
  test("Work and Contact anchors land on their sections", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/#work$/);
    await expect(page.locator("#work-title")).toBeInViewport();
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact-title")).toBeInViewport();
  });

  test("case study opens with one link and back restores the gallery position", async ({ page }) => {
    await page.goto("/");
    const cta = page.getByRole("link", { name: /Read case study: Giving Gamersberg an identity with depth/ });
    await cta.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const before = await page.evaluate(() => window.scrollY);
    await cta.click();
    await expect(page).toHaveURL(/\/work\/brand-identity$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Giving Gamersberg an identity with depth");
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect
      .poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - before), { timeout: 4000 })
      .toBeLessThan(400);
  });

  test("case studies chain to the next one and back to all work", async ({ page }) => {
    await page.goto("/work/community-servers");
    await expect(page.getByRole("link", { name: /All work/ }).first()).toHaveAttribute("href", "/#work");
    await page.getByRole("link", { name: "Building the CMS behind Gamersberg" }).click();
    await expect(page).toHaveURL(/\/work\/cms-dashboard$/);
  });

  test("on-page navigation jumps to a section", async ({ page }) => {
    await page.goto("/work/community-servers");
    const toc = page.getByRole("navigation", { name: "On this page" });
    const link = toc.getByRole("link", { name: /Web and mobile/ });
    if (!(await link.first().isVisible())) await toc.locator("summary").click();
    await link.filter({ visible: true }).first().click();
    await expect(page).toHaveURL(/#platforms$/);
    await expect(page.locator("#platforms-title")).toBeInViewport();
  });

  test("wordmark is a solid pill that follows the surface", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-nav-surface", "paper");
    await page.evaluate(() => {
      const header = document.querySelector("#work header");
      if (header) window.scrollTo(0, header.getBoundingClientRect().top + window.scrollY + 40);
    });
    await expect(html).toHaveAttribute("data-nav-surface", "accent");
  });

  test("keyboard: skip link comes first and is visible when focused", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard check runs on desktop");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Anshaj Ahuja" })).toBeFocused();
  });
});

test.describe("layout", () => {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    test(`no horizontal overflow at ${width}px`, async ({ page, isMobile }) => {
      test.skip(isMobile, "widths are set explicitly");
      await page.setViewportSize({ width, height: 900 });
      for (const path of ["/", "/resume", ...SLUGS.map((s) => `/work/${s}`)]) {
        await page.goto(path);
        const { sw, iw } = await page.evaluate(() => ({
          sw: document.documentElement.scrollWidth,
          iw: document.documentElement.clientWidth,
        }));
        expect(sw, `${path} @ ${width}`).toBeLessThanOrEqual(iw);
      }
    });
  }
});

test.describe("homepage motion sections", () => {
  test("the exploded view has its legend and case-study link", async ({ page }) => {
    await page.goto("/");
    const anatomy = page.locator("#anatomy");
    await expect(anatomy.getByRole("heading", { level: 2 })).toHaveText("A community, taken apart.");
    await expect(anatomy.getByRole("heading", { level: 3 })).toHaveCount(6);
    await expect(anatomy.getByRole("link", { name: /Read the case study/ })).toHaveAttribute("href", "/work/community-servers");
  });

  test("work cards stack as a sticky deck and every CTA stays reachable", async ({ page, isMobile }) => {
    test.skip(isMobile, "the deck is a large-screen layout");
    for (const [width, height] of [[1024, 768], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const cards = page.locator("[data-deck-card]");
      await expect(cards).toHaveCount(4);
      await expect(cards.first()).toHaveCSS("position", "sticky");
      for (let i = 0; i < 4; i++) {
        const bottom = await cards.nth(i).evaluate(async (c) => {
          const top = parseFloat(getComputedStyle(c).top);
          window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - top + 4, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 600));
          return c.querySelector("a[aria-label^='Read case study']")!.getBoundingClientRect().bottom;
        });
        expect(bottom, `card ${i + 1} at ${width}x${height}`).toBeLessThanOrEqual(height);
      }
    }
  });

    test("custom cursor and pixel-resolve headings (desktop)", async ({ page, isMobile }) => {
    test.skip(isMobile, "fine-pointer effects");
    await page.goto("/");
    await page.mouse.move(400, 300);
    await expect(page.locator("html")).toHaveClass(/has-smooth-cursor/);
    const h = page.locator("#contact-title");
    await h.scrollIntoViewIfNeeded();
    await expect(h).toHaveClass(/px-play/);
    // The heading text itself never changes.
    await expect(h).toHaveText("Let’s connect.");
  });

  test("section animals answer pointer and keyboard interactions", async ({ page }) => {
    await page.goto("/");
    for (const [animal, note] of [
      ["cat", "Curiosity starts here."],
      ["fox", "Follow the work."],
      ["frog", "Small leaps. New worlds."],
      ["owl", "Look beneath the surface."],
      ["penguin", "Bigger picture. Shared effort."],
      ["beaver", "Think. Make. Refine."],
      ["pigeon", "Every collaboration starts with hello."],
    ]) {
      const pet = page.locator(`[data-critter='${animal}']`);
      const button = pet.getByRole("button");
      await button.scrollIntoViewIfNeeded();
      if (animal === "penguin") {
        await button.focus();
        await page.keyboard.press("Enter");
      } else {
        await button.click();
      }
      await expect(pet.getByRole("status")).toHaveText(note);
    }
  });

  test("pixel animals belong to different homepage sections", async ({ page }) => {
    await page.goto("/");
    const animals = page.getByRole("button", { name: /Say hello to the pixel/ });
    await expect(animals).toHaveCount(7);
    const hero = page.locator("[aria-labelledby='hero-title']");
    await expect(hero.getByRole("button", { name: /Say hello to the pixel/ })).toHaveCount(1);
    await expect(hero.locator("h1 button")).toHaveCount(0);
    for (const [animal, section] of [["fox", "work"], ["frog", "explore"], ["owl", "anatomy"], ["penguin", "scale"], ["beaver", "approach"], ["pigeon", "contact"]]) {
      expect(await page.locator(`[data-critter='${animal}']`).evaluate((el) => el.closest("section")?.id)).toBe(section);
    }
    await page.getByRole("link", { name: "See the work", exact: true }).click();
    await expect(page.locator("#work-title")).toBeInViewport();
    await expect(hero.getByRole("button", { name: /pixel cat/ })).not.toBeInViewport();
    await page.goto("/work/community-servers");
    await expect(page.getByRole("button", { name: /Say hello to the pixel/ })).toHaveCount(0);
  });

  test("section companions illuminate the content they explain", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /pixel owl/ }).click();
    await expect.poll(() => page.locator("#anatomy [data-layer]").first().evaluate((el) => getComputedStyle(el, "::before").animationName)).toContain("inspect-layer");
    await page.getByRole("button", { name: /pixel beaver/ }).click();
    await expect(page.locator("[data-pillar]").first()).toHaveCSS("animation-name", /build-loop/);
    await page.getByRole("button", { name: /pixel pigeon/ }).click();
    await expect(page.locator("#contact a[href^='mailto:']")).toHaveCSS("text-decoration-thickness", "4px");
  });

  test("the hero work link stays reachable on short phones and tablets", async ({ page }) => {
    for (const [width, height] of [[320, 568], [1024, 768]]) {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const link = page.getByRole("link", { name: "See the work", exact: true });
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeInViewport();
    }
  });

    test("the scale band shows final numbers with their note", async ({ page }) => {
    await page.goto("/");
    const band = page.locator("[aria-labelledby='scale-title']");
    await band.scrollIntoViewIfNeeded();
    await expect(band).toContainText("1.5M+", { timeout: 4000 });
    await expect(band).toContainText("50K+");
    await expect(band).toContainText("Not the result of any single feature");
    await expect(band.getByRole("heading", { level: 2 })).toHaveText("The platform we built kept growing.");
  });

  test("typing peak brings Peak in; Escape sends him away", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard easter egg");
    await page.goto("/");
    await page.locator("body").click({ position: { x: 5, y: 300 } });
    await page.keyboard.type("peak");
    const peak = page.getByRole("img", { name: /Peak, the Gamersberg mascot/ });
    await expect(peak).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(peak).toBeHidden();
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("section animals still respond without animation", async ({ page }) => {
    await page.goto("/");
    for (const animal of ["cat", "owl", "beaver"]) {
      const pet = page.locator(`[data-critter='${animal}']`);
      await pet.getByRole("button").click();
      await expect(pet.getByRole("status")).not.toBeEmpty();
      expect(await pet.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    }
    expect(await page.locator("[data-pillar]").first().evaluate((el) => el.getAnimations().length)).toBe(0);
  });

  test("content is static and fully visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-hero-overlay]")).toBeHidden();
    const track = await page.locator("[data-hero-track]").evaluate((el) => el.getBoundingClientRect().height);
    expect(track).toBeLessThan(page.viewportSize()!.height * 1.2);
    const meta = page.locator("[data-meta]").first();
    await meta.scrollIntoViewIfNeeded();
    await expect(meta.locator("h3")).toHaveCSS("opacity", "1");
    // The exploded view is not a long sticky track.
    const anatomy = await page.locator("#anatomy").evaluate((el) => el.getBoundingClientRect().height);
    expect(anatomy).toBeLessThan(page.viewportSize()!.height * 2.2);
    await expect(page.locator("#contact-title")).toHaveText("Let’s connect.");
  });
});

test.describe("contact", () => {
  test("copy email gives feedback", async ({ page, context, browserName }) => {
    test.skip(browserName !== "chromium");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/#contact");
    await page.getByRole("button", { name: "Copy email" }).click();
    await expect(page.getByRole("status").filter({ hasText: "copied" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("anshajahujaa@gmail.com");
  });

  test("email and phone are working links", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "anshajahujaa@gmail.com" }).first()).toHaveAttribute(
      "href",
      "mailto:anshajahujaa@gmail.com",
    );
    await expect(page.locator("#contact a[href='tel:+918905130393']")).toBeAttached();
  });
});

test.describe("community servers", () => {
  test("live link, ten sections and evidence boundaries", async ({ page }) => {
    await page.goto("/work/community-servers");
    const live = page.getByRole("link", { name: /See it live/ });
    await expect(live).toHaveAttribute("href", "https://www.gamersberg.com/community/blox-fruits");
    await expect(live).toHaveAttribute("target", "_blank");
    await expect(page.locator("article section[id] h2")).toHaveCount(10);
    await expect(page.getByText(/not validated by a research study/)).toBeVisible();
    await expect(page.getByText(/Intended · not captured/).first()).toBeVisible();
    await expect(page.getByText(/On this phone/).first()).toBeVisible();
  });

  test("the loop diagram switches between before and after", async ({ page }) => {
    await page.goto("/work/community-servers");
    const after = page.getByRole("button", { name: "After: one server" });
    await after.scrollIntoViewIfNeeded();
    await after.click();
    await expect(after).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("After · inside one server")).toBeVisible();
  });

  test("zoom opens a dialog that Escape closes", async ({ page }) => {
    await page.goto("/work/community-servers");
    const zoom = page.getByRole("button", { name: /Zoom image: Gamersberg’s Blox Fruits community on desktop/ });
    await zoom.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(zoom).toBeFocused();
  });
});

test.describe("reply demo", () => {
  test("Reply attaches, Esc cancels, send keeps context, reset restores", async ({ page }) => {
    await page.goto("/work/community-servers");
    await page.getByRole("button", { name: "Reply to Mira" }).click();
    await expect(page.getByRole("button", { name: "Cancel reply to Mira" })).toBeVisible();
    await expect(page.locator("#demo-input")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: /Cancel reply/ })).toHaveCount(0);
    await page.getByRole("button", { name: "Reply to Kabir" }).click();
    await page.locator("#demo-input").fill("Count me in");
    await page.getByRole("button", { name: "Send message" }).click();
    const convo = page.getByLabel("Demo conversation");
    await expect(convo).toContainText("Count me in");
    await expect(convo).toContainText("In reply to Kabir");
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(convo).not.toContainText("Count me in");
  });

  test("swiping a message right attaches it", async ({ page, isMobile }) => {
    test.skip(isMobile, "pointer drag simulated with the mouse on desktop");
    await page.goto("/work/community-servers");
    const row = page.getByLabel("Demo conversation").locator("li").filter({ hasText: "Theo" });
    await row.scrollIntoViewIfNeeded();
    const box = (await row.boundingBox())!;
    await page.mouse.move(box.x + 60, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 100, box.y + box.height / 2, { steps: 4 });
    await page.mouse.move(box.x + 150, box.y + box.height / 2, { steps: 4 });
    await page.mouse.up();
    await expect(page.getByRole("button", { name: "Cancel reply to Theo" })).toBeVisible();
  });
});

test.describe("other case studies", () => {
  test("brand identity keeps its story and images", async ({ page }) => {
    await page.goto("/work/brand-identity");
    await expect(page.getByRole("heading", { name: "Surface, depth and a mask" })).toBeVisible();
    await expect(page.getByText("04 · Meet Peak")).toBeAttached();
    await expect(page.getByRole("img", { name: /character reference/ })).toBeAttached();
  });

  test("cms is second in the gallery and separates built from specified work", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("list", { name: "Jump to a case study" }).getByRole("link").nth(1)).toContainText("CMS dashboard");
    await page.goto("/work/cms-dashboard");
    const scope = page.getByRole("list", { name: "Scope and status of each part" });
    await expect(scope.getByText("Specified for engineering")).toHaveCount(1);
    await expect(scope.getByText("Backend APIs for every module")).toBeAttached();
  });

  test("material stories sits below the gallery and is labelled an independent concept", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[id^='project-']")).toHaveCount(4);
    const explore = page.locator("#explore");
    await expect(explore.getByRole("heading", { level: 2 })).toHaveText("Beyond product work");
    await expect(explore.getByRole("link", { name: /Explore the project: Material Stories/ })).toHaveAttribute("href", "/work/material-stories");
    await page.goto("/work/material-stories");
    await expect(page.getByText(/not an official Material Depot site/).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /All work/ }).first()).toHaveAttribute("href", "/#explore");
    await expect(page.getByRole("link", { name: /See it live/ })).toHaveAttribute("href", "https://material-stories.vercel.app");
  });

  test("trading links to the live product", async ({ page }) => {
    await page.goto("/work/trading-platform");
    await expect(page.getByRole("link", { name: /See it live/ })).toHaveAttribute("href", "https://www.gamersberg.com/blox-fruits/trading");
  });
});

test.describe("sharing and search", () => {
  test("pages carry Open Graph, Twitter and canonical tags", async ({ page }) => {
    for (const path of ["/", "/work/community-servers", "/resume"]) {
      await page.goto(path);
      await expect(page.locator('meta[property="og:title"]'), path).toHaveCount(1);
      await expect(page.locator('meta[property="og:image"]'), path).toHaveCount(1);
      await expect(page.locator('meta[name="twitter:card"]'), path).toHaveAttribute("content", "summary_large_image");
      await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute(
        "href",
        `https://portfolioanshaj.vercel.app${path === "/" ? "" : path}`,
      );
    }
    await page.goto("/");
    const ld = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(ld ?? "{}")).toMatchObject({ "@type": "Person", name: "Anshaj Ahuja", jobTitle: "Product & UI/UX Designer" });
  });

  test("sitemap, robots and the share image are served", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const slug of SLUGS) expect(xml).toContain(`/work/${slug}`);
    expect(xml).not.toContain("discovery-onboarding");
    expect((await request.get("/robots.txt")).ok()).toBe(true);
    expect((await request.get("/opengraph-image")).headers()["content-type"]).toContain("image/png");
  });
});

test.describe("dark theme", () => {
  test("the moon switches the theme, persists it and puts the party hat on", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: "Dark theme" });
    const hat = page.locator("[data-part='party-hat']").first();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(hat).toHaveCSS("opacity", "0");
    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(11, 16, 24)");
    await expect(hat).toHaveCSS("opacity", "1");
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await toggle.click();
    await expect(html).not.toHaveAttribute("data-theme", "dark");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(245, 242, 235)");
  });
});
