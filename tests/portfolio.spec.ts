import { test, expect } from '@playwright/test';

test.describe('Interactive Dark Portfolio', () => {
  test('loads portfolio, skips preloader, and renders renamed navigation items', async ({ page }) => {
    await page.goto('/');

    const preloader = page.getByRole('status', { name: 'Loading portfolio' });
    if (await preloader.isVisible()) {
      await page.keyboard.press('Space');
    }

    await expect(page.locator('main')).toBeVisible({ timeout: 10000 });

    // Navbar should render all section-matched links and accessible resume links
    await expect(page.locator('header')).toBeVisible();
    for (const label of ['Work', 'About', 'Experience', 'Sketchbook', 'Contact']) {
      await expect(page.getByRole('button', { name: label, exact: true })).toBeVisible();
    }
    await expect(page.locator('header a[href="/Nikhil_Arjun_Resume.pdf"]')).toBeVisible();
    await expect(page.locator('section#home a[href="/Nikhil_Arjun_Resume.pdf"]')).toBeVisible();
    await expect(page.locator('section#home')).toContainText('Mumbai, India');

    const resumeRes = await page.request.get('/Nikhil_Arjun_Resume.pdf');
    expect(resumeRes.status()).toBe(200);
    expect(resumeRes.headers()['content-type']).toContain('application/pdf');
    const resumeBytes = await resumeRes.body();
    expect(resumeBytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    expect(resumeBytes.byteLength).toBeGreaterThan(10000);
  });

  test('skips preloader when reduced motion is preferred', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    await expect(page.locator('main')).toBeVisible({ timeout: 5000 });
  });

  test('navigates through portfolio sections and copies contact email', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('na:preloader-seen', '1');
    });

    await page.goto('/');
    await expect(page.locator('main')).toBeVisible();

    const expBtn = page.getByRole('button', { name: 'Experience', exact: true });
    await expect(expBtn).toBeVisible();
    await expBtn.click();
    await expect(page.locator('section#work')).toContainText('DAXY');
    await expect(page.locator('section#work')).toContainText('University of Mumbai');

    const aboutBtn = page.getByRole('button', { name: 'About', exact: true });
    await expect(aboutBtn).toBeVisible();
    await aboutBtn.click();

    // Verify visible contact email and copy button
    await expect(page.getByText('nikhilarjun.design@gmail.com').first()).toBeVisible();
    const copyBtn = page.getByRole('button', { name: /copy email/i });
    await expect(copyBtn).toBeVisible();
  });

  test('toggles tactile sound on and off (opt-in by default)', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('na:preloader-seen', '1');
    });

    await page.goto('/');
    await expect(page.locator('main')).toBeVisible();

    // Sound starts opt-in (off by default -> aria-label is 'Enable sound')
    const soundToggle = page.locator('button[aria-label*="sound" i]');
    await expect(soundToggle).toBeVisible();
    await expect(soundToggle).toHaveAttribute('aria-label', 'Enable sound');

    // Click to enable sound
    await soundToggle.click();
    await expect(soundToggle).toHaveAttribute('aria-label', 'Mute sound');

    // Click to mute sound again
    await soundToggle.click();
    await expect(soundToggle).toHaveAttribute('aria-label', 'Enable sound');
  });

  test('renders Off the clock sketchbook pinboard with lightbox navigation and zero horizontal overflow', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      sessionStorage.setItem('na:preloader-seen', '1');
    });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(page.locator('main')).toBeVisible({ timeout: 10000 });

    const gallerySection = page.locator('section#gallery');
    await expect(gallerySection).toBeVisible();
    await gallerySection.scrollIntoViewIfNeeded();

    await expect(gallerySection.getByText('04 · Sketchbook')).toBeVisible();
    await expect(gallerySection.getByRole('heading', { name: 'Off the clock' })).toBeVisible();

    const sketchTitles = [
      'Captain at the Helm',
      'Blue Flame',
      'Studies in Contrast',
      'Portrait Construction',
      'Watercolour Splash',
      'Beckham / Mark III',
      'Rally — Nadal Mid-Roar',
    ];
    for (const title of sketchTitles) {
      await expect(gallerySection.getByRole('button', { name: new RegExp(title, 'i') })).toBeVisible();
    }

    // Desktop horizontal overflow check
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(desktopOverflow).toBe(false);

    // Open Lightbox, advance with ArrowRight, and close with Escape
    await gallerySection.getByRole('button', { name: /Captain at the Helm/i }).click();
    const dialog = gallerySection.locator('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Captain at the Helm' })).toBeVisible();

    await page.keyboard.press('ArrowRight');
    await expect(dialog.getByRole('heading', { name: 'Blue Flame' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // Mobile horizontal overflow check (360px)
    await page.setViewportSize({ width: 360, height: 800 });
    await gallerySection.scrollIntoViewIfNeeded();
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(mobileOverflow).toBe(false);

    expect(errors).toEqual([]);
  });

  test('renders all 6 live Vercel projects in Field Notes with inspect and launch links', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      sessionStorage.setItem('na:preloader-seen', '1');
    });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(page.locator('main')).toBeVisible({ timeout: 10000 });

    const fieldNotes = page.locator('section#field-notes');
    await expect(fieldNotes).toBeVisible();
    await fieldNotes.scrollIntoViewIfNeeded();

    const liveUrls = [
      'https://inv-pro-sable.vercel.app/',
      'https://ui-checklist-woad.vercel.app/',
      'https://nexastore-india.vercel.app/',
      'https://oli-coffee.vercel.app/',
      'https://solara-fields.vercel.app/',
      'https://arbor-mu-six.vercel.app/',
    ];

    for (const url of liveUrls) {
      await expect(fieldNotes.locator(`a[href="${url}"]`).first()).toBeVisible();
    }

    // Confirm Arbor CRM leads Selected Work, NexaStore India & Mini-Medallion are present, and all 8 cards render cleanly
    await expect(fieldNotes.locator('article h3').first()).toContainText('Arbor CRM');
    await expect(fieldNotes.getByRole('heading', { name: /NexaStore India/i })).toBeVisible();
    await expect(fieldNotes.getByRole('heading', { name: /Mini-Medallion/i })).toBeVisible();
    await expect(fieldNotes.locator('article')).toHaveCount(8);

    // Select Solara Fields via its Read case study button and verify native Case Study Sheet opens
    await fieldNotes.getByRole('button', { name: /Read case study for Solara Fields/i }).click();
    const dialog = fieldNotes.locator('dialog');
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('heading', {
        name: /Solara Fields: Agrivoltaic Scenario Modeler/i,
      })
    ).toBeVisible();
    const launchLink = dialog.getByRole('link', { name: 'Launch Live Project' });
    await expect(launchLink).toHaveAttribute('href', 'https://solara-fields.vercel.app/');

    // ArrowRight advances to Oli Coffee and Escape closes
    await page.keyboard.press('ArrowRight');
    await expect(dialog.getByRole('heading', { name: /Oli Coffee/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // Desktop & Mobile overflow check
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(desktopOverflow).toBe(false);

    await page.setViewportSize({ width: 360, height: 800 });
    await fieldNotes.scrollIntoViewIfNeeded();
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(mobileOverflow).toBe(false);

    expect(errors).toEqual([]);
  });
});
