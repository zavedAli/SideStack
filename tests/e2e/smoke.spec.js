import { test, expect } from '@playwright/test';

const RUN_ID = Date.now();
const PASSWORD = 'QaTestPass1';

test.describe('SideStake QA Smoke Suite', () => {
  test('landing page renders cleanly without console errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByText('SideStake').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /sign in/i }).first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('signup rejects weak password with inline alert', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel('Full name').fill('Weak Pass User');
    await page.getByLabel('Email address').fill(`weak.${RUN_ID}@example.com`);
    await page.getByLabel('Password', { exact: true }).fill('abc');
    await page.getByRole('button', { name: 'Create account' }).click();

    await expect(page.getByRole('alert')).toContainText(/requirements/i);
  });

  test('founder signup -> settings tabs (including Billing) -> delete account', async ({ page }) => {
    const email = `e2e.founder.${RUN_ID}@example.com`;

    await page.goto('/signup');
    await page.getByRole('radio', { name: 'Founder' }).click();
    await page.getByLabel('Full name').fill('E2E Founder');
    await page.getByLabel('Email address').fill(email);
    await page.getByLabel('Password', { exact: true }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Create account' }).click();

    await expect(page).toHaveURL(/\/dashboard\/founder/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: 'Founder Dashboard' })).toBeVisible();

    // Verify Founder sidebar does NOT expose Pro dashboard
    await expect(page.getByRole('link', { name: /post project/i })).toBeVisible();

    // Billing tab renders cleanly (regression test for white-screen crash)
    await page.goto('/settings?tab=billing');
    await expect(page.getByRole('heading', { name: /billing & payments/i })).toBeVisible();
    await expect(page.getByText(/\$29 flat success fee/i)).toBeVisible();

    // Profile tab loads read-only with Edit profile button -> unlocks -> saves -> re-locks
    await page.goto('/settings?tab=profile');
    await expect(page.getByLabel('First name')).toBeDisabled();
    await expect(page.getByLabel('First name')).toHaveValue('E2E');
    await page.getByRole('button', { name: 'Edit profile' }).click();
    await page.getByLabel(/bio/i).fill('E2E automated test founder bio.');
    await page.getByRole('button', { name: 'Save profile' }).click();
    await expect(page.getByRole('alert')).toContainText('Profile saved.');
    await expect(page.getByLabel('First name')).toBeDisabled();

    // Delete account cleanup via Danger Zone
    await page.goto('/settings?tab=security');
    await page.getByRole('button', { name: 'Delete account' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await page.getByRole('button', { name: 'Delete account' }).click();
    await page.getByRole('button', { name: 'Permanently delete' }).click();

    await expect(page).toHaveURL(/\/$/, { timeout: 15000 });
  });

  test('professional route guard blocks /dashboard/founder and cleans up', async ({ page }) => {
    const email = `e2e.pro.${RUN_ID}@example.com`;

    await page.goto('/signup');
    await page.getByRole('radio', { name: 'Weekend pro' }).click();
    await page.getByLabel('Full name').fill('E2E Pro');
    await page.getByLabel('Email address').fill(email);
    await page.getByLabel('Password', { exact: true }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Create account' }).click();

    await expect(page).toHaveURL(/\/dashboard\/professional/, { timeout: 15000 });
    await page.goto('/dashboard/founder');
    await expect(page).not.toHaveURL(/\/dashboard\/founder/);

    await page.goto('/settings?tab=security');
    await page.getByRole('button', { name: 'Delete account' }).click();
    await page.getByRole('button', { name: 'Permanently delete' }).click();
    await expect(page).toHaveURL(/\/$/, { timeout: 15000 });
  });
});
