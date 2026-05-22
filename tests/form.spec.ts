import { test, expect } from '@playwright/test';

test.describe('Página de Contato', () => {
  test('página carrega com formulário e informações de contato', async ({ page }) => {
    await page.goto('/contato');
    await expect(page).toHaveTitle(/Contato.*MB Arquitetura/);
    await expect(page.locator('h1')).toContainText('projeto');
    await expect(page.locator('#contact-form')).toBeVisible();
    await expect(page.locator('#field-nome')).toBeVisible();
    await expect(page.locator('#field-email')).toBeVisible();
    await expect(page.locator('#field-mensagem')).toBeVisible();
  });

  test('exibe erros de validação ao submeter formulário vazio', async ({ page }) => {
    await page.goto('/contato');
    await page.locator('#form-submit').click();

    await expect(page.locator('#erro-nome')).not.toBeEmpty();
    await expect(page.locator('#erro-email')).not.toBeEmpty();
    await expect(page.locator('#erro-mensagem')).not.toBeEmpty();
  });

  test('exibe sucesso após envio bem-sucedido (POST interceptado)', async ({ page }) => {
    // Intercepta a chamada ao Web3Forms e retorna sucesso sem fazer request real
    await page.route('https://api.web3forms.com/submit', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Email sent successfully!' }),
      });
    });

    await page.goto('/contato');

    await page.locator('#field-nome').fill('João Silva');
    await page.locator('#field-email').fill('joao@exemplo.com.br');
    await page.locator('#field-mensagem').fill('Olá, tenho interesse em um projeto residencial multifamiliar em João Pessoa.');

    await page.locator('#form-submit').click();

    await expect(page.locator('#form-success')).toBeVisible();
    await expect(page.locator('#form-success')).toContainText('Mensagem enviada');
    await expect(page.locator('#contact-form')).toBeHidden();
  });

  test('pode enviar outra mensagem após sucesso', async ({ page }) => {
    await page.route('https://api.web3forms.com/submit', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Email sent successfully!' }),
      });
    });

    await page.goto('/contato');
    await page.locator('#field-nome').fill('Maria Costa');
    await page.locator('#field-email').fill('maria@exemplo.com.br');
    await page.locator('#field-mensagem').fill('Gostaria de informações sobre projetos em Cabedelo, próximo à orla.');

    await page.locator('#form-submit').click();
    await expect(page.locator('#form-success')).toBeVisible();

    await page.locator('#form-reset').click();

    await expect(page.locator('#contact-form')).toBeVisible();
    await expect(page.locator('#form-success')).toBeHidden();
    await expect(page.locator('#field-nome')).toHaveValue('');
  });

  test('informações de contato exibem WhatsApp e e-mail', async ({ page }) => {
    await page.goto('/contato');
    // Filtra pelo link dentro da seção de info de contato (evita conflito com o footer)
    const waLink = page.locator('.contact-info__link--wa');
    await expect(waLink).toBeVisible();
    const mailLink = page.locator('.contact-info__link--mail');
    await expect(mailLink).toBeVisible();
  });
});
