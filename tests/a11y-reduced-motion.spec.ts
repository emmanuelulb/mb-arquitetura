import { test, expect } from '@playwright/test';

test.describe('prefers-reduced-motion: animações desativam', () => {
  test.use({ colorScheme: 'light' });

  test('home: project card sem transform no hover (reduced-motion ativado)', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit não emula reducedMotion confiavelmente');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/portfolio');
    const card = page.locator('.project-card').first();
    await card.scrollIntoViewIfNeeded();
    const duration = await card.evaluate((el) => parseFloat(window.getComputedStyle(el).transitionDuration));
    expect(duration, 'transition deve ser efetivamente zero com reduced-motion').toBeLessThan(0.01);
  });

  test('header drawer: transition zerada com reduced-motion', async ({ page, isMobile, browserName }) => {
    test.skip(!isMobile, 'Drawer só existe em mobile');
    test.skip(browserName === 'webkit', 'WebKit não emula reducedMotion confiavelmente');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const drawer = page.locator('#mobile-drawer');
    const duration = await drawer.evaluate((el) => parseFloat(window.getComputedStyle(el).transitionDuration));
    expect(duration, 'drawer transition deve ser efetivamente zero com reduced-motion').toBeLessThan(0.01);
  });

  test('lightbox da galeria: transition zerada com reduced-motion', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit não emula reducedMotion confiavelmente');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/portfolio/residencial-aurora');
    const lightbox = page.locator('#gallery-lightbox');
    const duration = await lightbox.evaluate((el) => parseFloat(window.getComputedStyle(el).transitionDuration));
    expect(duration, 'lightbox transition deve ser efetivamente zero com reduced-motion').toBeLessThan(0.01);
  });

  test('CSS contém @media (prefers-reduced-motion: reduce)', async ({ page }) => {
    await page.goto('/');
    const hasReducedMotionMedia = await page.evaluate(() => {
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          for (const rule of Array.from(sheet.cssRules)) {
            if (rule.cssText.includes('prefers-reduced-motion')) return true;
          }
        } catch {
          // CORS-blocked stylesheet — ignorar
        }
      }
      return false;
    });
    expect(hasReducedMotionMedia, 'Site deve respeitar prefers-reduced-motion via @media').toBe(true);
  });
});
