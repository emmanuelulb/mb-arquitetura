import { test, expect } from '@playwright/test';

test.describe('Keyboard navigation', () => {
  test('skip-link: aparece no Tab, pula para main com Enter', async ({ page, browserName }) => {
    // Safari (WebKit) por padrão não foca em links via Tab — exige "Press Tab to
    // highlight each item on a webpage" nas configurações de acessibilidade do
    // macOS. Comportamento conhecido e documentado. Em Safari, usuários que precisam
    // de teclado pleno já ativam essa preferência.
    test.skip(browserName === 'webkit', 'Safari requer config manual para Tab em links');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.url()).toContain('#main-content');
  });

  test('formulário de contato: navegação por Tab respeita ordem lógica', async ({ page }) => {
    await page.goto('/contato');
    await page.locator('#field-nome').focus();
    await expect(page.locator('#field-nome')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#field-email')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#field-telefone')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#field-mensagem')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#form-submit')).toBeFocused();
  });

  test('formulário: pode submeter com Enter dentro do form', async ({ page }) => {
    await page.route('https://api.web3forms.com/submit', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      });
    });
    await page.goto('/contato');
    await page.locator('#field-nome').fill('Ana Souza');
    await page.locator('#field-email').fill('ana@exemplo.com.br');
    await page.locator('#field-mensagem').fill('Mensagem de teste enviada via teclado para validar fluxo de a11y.');
    await page.locator('#form-submit').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#form-success')).toBeVisible();
  });

  test('mobile drawer: abre com Enter no hamburger, fecha com Esc, foco volta', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Drawer só aparece em viewport mobile');
    await page.goto('/');
    const hamburger = page.locator('#hamburger-btn');
    await hamburger.focus();
    await expect(hamburger).toBeFocused();
    await page.keyboard.press('Enter');
    const drawer = page.locator('#mobile-drawer');
    await expect(drawer).not.toHaveAttribute('inert');
    await page.keyboard.press('Escape');
    await expect(drawer).toHaveAttribute('inert', '');
    await expect(hamburger).toBeFocused();
  });

  test('lightbox da galeria: abre, navega com setas, fecha com Esc, foco volta', async ({ page }) => {
    await page.goto('/portfolio/residencial-aurora');
    const firstThumb = page.locator('.gallery__thumb').first();
    await firstThumb.scrollIntoViewIfNeeded();
    await firstThumb.focus();
    await page.keyboard.press('Enter');
    const lightbox = page.locator('#gallery-lightbox');
    await expect(lightbox).not.toHaveAttribute('inert');
    const closeBtn = page.locator('#gallery-close');
    await expect(closeBtn).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#gallery-counter')).toContainText('2 /');
    await page.keyboard.press('Escape');
    await expect(lightbox).toHaveAttribute('inert', '');
    await expect(firstThumb).toBeFocused();
  });

  test('focus visível em links/buttons (outline aparece com Tab)', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Safari requer config manual para Tab em links');
    await page.goto('/');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el) return null;
      const cs = window.getComputedStyle(el);
      return {
        tag: el.tagName,
        outlineStyle: cs.outlineStyle,
        outlineWidth: cs.outlineWidth,
        outlineColor: cs.outlineColor,
      };
    });
    expect(focused, 'focused element should exist').not.toBeNull();
    expect(focused!.outlineStyle, 'focus indicator must be visible').not.toBe('none');
  });
});
