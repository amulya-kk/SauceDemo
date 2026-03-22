import {test,expect} from '@playwright/test';
import { LoginPage } from '../Page/LoginPage';

test("Login with valid credentials",async ({page})=>{   
    await page.goto("https://www.saucedemo.com/");

    const loginPage = new LoginPage(page);
    await loginPage.Login("standard_user","secret_sauce");

    //assertions
    //     await expect(page.locator('div[class="login_logo"]')).toBeVisible();
    // await page.fill("#user-name","standard_user");
    // await page.fill("#password","secret_sauce");
    // await page.click("#login-button");
    //asertions
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test("login with invalid credentials",async ({page})=>{     
    await page.goto("https://www.saucedemo.com/");

    const loginPage = new LoginPage(page);
    await loginPage.Login("standard_user","secret_sauce1");

    //assertions
    await expect(page.locator('h3[data-test="error"]')).toBeVisible();
    await expect(page.locator('h3[data-test="error"]')).toHaveText("Epic sadface: Username and password do not match any user in this service");
});
//npx playwright test 'tests/Login.spec.ts' --project='Chromium'