import {Locator, Page} from '@playwright/test';

export class AddToCartPage{
    readonly page:Page;
    readonly addToCartButton:Locator;
    readonly shoppingCartBadge:Locator;

    constructor(page:Page){
        this.page=page;
        this.addToCartButton=page.locator("#add-to-cart-sauce-labs-bolt-t-shirt");
        this.shoppingCartBadge=page.locator(".shopping_cart_badge");
    }

    async AddToCart(){
        await this.addToCartButton.click();
        await this.shoppingCartBadge.click();
    }
}