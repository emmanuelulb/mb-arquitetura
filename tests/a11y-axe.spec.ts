import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  { path: '/', name: 'Home' },
  { path: '/portfolio', name: 'Portfólio' },
  { path: '/portfolio/residencial-aurora', name: 'Projeto Aurora' },
  { path: '/contato', name: 'Contato' },
];

test.describe('Axe a11y audit (WCAG 2.1 AA)', () => {
  for (const { path, name } of PAGES) {
    test(`${name} (${path}) — zero violations WCAG 2.1 AA`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState('networkidle');

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      if (results.violations.length > 0) {
        console.log(`\n=== Violations on ${path} ===`);
        for (const v of results.violations) {
          console.log(`[${v.impact}] ${v.id}: ${v.help}`);
          console.log(`  → ${v.helpUrl}`);
          for (const node of v.nodes.slice(0, 3)) {
            console.log(`  • ${node.html.slice(0, 200)}`);
          }
        }
      }

      expect(results.violations, `${results.violations.length} violation(s) found on ${path}`).toEqual([]);
    });
  }
});
