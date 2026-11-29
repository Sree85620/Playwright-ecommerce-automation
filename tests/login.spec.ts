
import { test, expect } from '@playwright/test';

test.describe('ECOM-104: Customer Login', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  // TC01: Login with valid credentials
  test('TC01 - Valid login', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  // TC02: Login with incorrect password
  test('TC02 - Invalid password', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong123');
    await page.getByRole('button', { name: 'Login' }).click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Epic sadface:');
  });

  // TC03: Empty username
  test('TC03 - Empty username', async ({ page }) => {
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Username is required');
  });

  // TC04: Empty password
  test('TC04 - Empty password', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Password is required');
  });

  // TC05: Both fields empty
  test('TC05 - Empty username and password', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Username is required');
  });

  // TC06: Locked account
  test('TC06 - Locked account', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });

});
