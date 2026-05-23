import { test, expect } from '@playwright/test';

test.describe('Navegação básica', () => {
  test('home carrega e tem headline principal', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/MB Arquitetura/);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('header tem logo e navegação (desktop) ou hamburger (mobile)', async ({ page, isMobile }) => {
    await page.goto('/');
    await expect(page.locator('#site-header')).toBeVisible();
    if (isMobile) {
      // Mobile: navegação está no drawer, exposta via hamburger
      await expect(page.locator('#hamburger-btn')).toBeVisible();
    } else {
      // Desktop: links inline no header
      await expect(page.locator('a[href="/portfolio"]').first()).toBeVisible();
      await expect(page.locator('a[href="/contato"]').first()).toBeVisible();
    }
  });

  test('footer está presente', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toBeVisible();
  });

  test('página 404 é exibida para rota inexistente', async ({ page }) => {
    await page.goto('/pagina-que-nao-existe');
    await expect(page.locator('h1')).toContainText('Página não encontrada');
    await expect(page.locator('.not-found__code')).toContainText('404');
  });

  test('skip-link está presente e acessível', async ({ page }) => {
    await page.goto('/');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeAttached();
    await expect(skipLink).toHaveAttribute('href', '#main-content');
  });
});
