import {test,expect} from '@playwright/test';
import { LoginPage} from '../Page/LoginPage';
import { AddToCartPage } from '../Page/AddToCartPage';

test ("Add to cart",async ({page})=>{
    await page.goto("https://www.saucedemo.com/");  

    const loginPage = new LoginPage(page);
    await loginPage.Login("standard_user","secret_sauce");

    //assertions
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

   // await expect(page.getByText("Sauce Labs Bolt T-Shirt")).toBeVisible();

   const Addtocartpage = new AddToCartPage(page);
    await Addtocartpage.AddToCart();
    // await page.locator("#add-to-cart-sauce-labs-bolt-t-shirt").click();

    // await page.locator(".shopping_cart_badge").click();
    await expect(page.locator(".inventory_item_name")).toHaveText("Sauce Labs Bolt T-Shirt");


});