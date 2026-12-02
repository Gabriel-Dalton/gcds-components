import { AxeBuilder } from '@axe-core/playwright';

import { expect } from '@playwright/test';
import { test } from '../../../../tests/base';

test.describe('gcds-stepper', () => {
  test('renders after an invalid step is corrected', async ({ page }) => {
    await page.evaluate(async () => {
      const stepper = document.createElement('gcds-stepper');
      stepper.id = 'updated-stepper';
      stepper.textContent = 'Contact details';
      stepper.currentStep = 4;
      stepper.totalSteps = 3;
      document.body.append(stepper);
      await stepper.componentOnReady();
      stepper.currentStep = 2;
    });

    await expect(
      page.locator('#updated-stepper').getByRole('heading', {
        name: /Step 2 of 3.*Contact details/i,
      }),
    ).toBeVisible();
  });

  test('renders', async ({ page }) => {
    const element = page.locator('gcds-stepper');

    // Wait for element to attach and become visible, allowing up to 10s
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.waitFor({ timeout: 10000 });

    // Check if it has the 'hydrated' class
    await expect(element).toHaveClass('hydrated');
  });
});

/**
 * Accessibility tests
 * Axe-core rules: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md#wcag-21-level-a--aa-rules
 */

test.describe('gcds-stepper a11y tests', () => {
  /**
   * Colour contrast
   */
  test('Colour contrast', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withRules(['color-contrast'])
      .analyze();
    expect(results.violations).toHaveLength(0);
  });
});
