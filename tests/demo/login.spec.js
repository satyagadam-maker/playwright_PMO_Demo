import { test, expect } from '@playwright/test';
import {LoginPage} from '../../pages/login';

test('test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.login("tomsmith", "SuperSecretPassword!");
  
  // await page.locator('body').press('ControlOrMeta+ArrowLeft');
  // await page.goto('https://the-internet.herokuapp.com/login');
  // await page.getByLabel('Username').click();
  // await page.getByLabel('Username').fill('tomsmith');
  // await page.getByLabel('Password').click();
  // await page.getByLabel('Password').fill('SuperSecretPassword!');
  // await page.getByRole('button', { name: ' Login' }).click();
});