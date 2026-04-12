import {test,request,expect} from '@playwright/test';

test ("API Login",async ({request})=>{  

    const response = await request.post('https://www.saucedemo.com/api/login', 
        { data: { username: 'standard_user', password: 'secret_sauce' } 
    });

    expect(response.status()).toBe(405); 

});

test ("network mocking",async ({page})=>{

    await page.route('https://www.saucedemo.com/api/login', route => {
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ token: 'mocked_token' })
        });
    });
  });