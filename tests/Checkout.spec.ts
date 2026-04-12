import {test,expect} from '@playwright/test';
import { LoginPage} from '../Page/LoginPage';
import { AddToCartPage } from '../Page/AddToCartPage';
import { CheckoutPage } from '../Page/CheckoutPage';   

// test ("Checkout",async ({page})=>{
//     await page.goto("https://www.saucedemo.com/");

//     const loginPage = new LoginPage(page);
//     await loginPage.Login("standard_user","secret_sauce");
//     //assertions
//     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");           

//     const addtocartpage = new AddToCartPage(page);
//     await addtocartpage.AddToCart();
//     await addtocartpage.shoppingCartBadge.click();

//     await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");

//     await page.getByRole("button", { name: "Checkout" }     ).click();

//     await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");

//     const checkoutPage = new CheckoutPage(page);
//     await checkoutPage.FillCheckoutInformation("John","Doe","12345");

//     // await page.locator("#first-name").fill("John");
//     // await page.locator("#last-name").fill("Doe");
//     // await page.locator("#postal-code").fill("12345");   

//     // await page.locator("#continue").click();

//     await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
// });

//hybrid workflow
test ("Checkout",async ({page,request})=>{

     // 1. API: Add item to cart instantly (No UI clicks)
  await request.post('/api/cart/add', { data: { id: 'bolt-t-shirt' } }); 

         // 2. UI: Go straight to the checkout page
  const loginPage = new LoginPage(page);
 await loginPage.Login("standard_user","secret_sauce");
    //assertions
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");           

    const addtocartpage = new AddToCartPage(page);
    await addtocartpage.AddToCart();
    await addtocartpage.shoppingCartBadge.click();
  
  // 4. API: Verify order exists in backend
  const response = await request.get('/api/orders/last');
  expect(response.ok()).toBeTruthy();

   const checkoutPage = new CheckoutPage(page);
    await checkoutPage.FillCheckoutInformation("John","Doe","12345");
});
