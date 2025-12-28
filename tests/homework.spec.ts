import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SweetsPage } from '../pages/SweetsPage';
import { BasketPage } from '../pages/BasketPage';

test.describe('SweetShop Homework Tests', () => {

  // Test 1: Positive Login (Form interaction)
  test('TC 01 - Successful Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('student@test.com', 'password123');
    await expect(page).toHaveURL('https://sweetshop.netlify.app/');
  });

  // Test 2: Negative Login (Wrong input)
  test('TC 02 - Invalid Login should fail', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('wrong@user.com', 'wrongpassword');
    // Check that we are still on the login page (it didn't redirect)
    await expect(page).toHaveURL(/.*login/);
  });

  // Test 3: Navigation Element
  test('TC 07 - Navigate to About page', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');
    await page.click('text=About');
    await expect(page).toHaveURL(/.*about/);
  });

  // Test 4: Add to Basket (Button interaction)
  test('TC 04 - Add item updates badge count', async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.navigate();
    await sweetsPage.addToBasket('Sherbet Dib Dab');
    const badge = page.locator('.badge-success');
    await expect(badge).toHaveText('1');
  });

  // Test 5: Basket Calculation (URL Assertion)
  test('TC 05 - Basket page shows items', async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.navigate();
    await sweetsPage.addToBasket('Chocolate Mice');
    
    const basketPage = new BasketPage(page);
    await basketPage.navigate();
    await expect(page).toHaveURL(/.*basket/);
    const totalPrice = await basketPage.getTotal();
    expect(totalPrice).toContain('Total'); // Check that price display exists
  });
});