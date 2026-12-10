import { Page, Locator } from '@playwright/test';


export class InventoryPage {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly inventoryItems: Locator;
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;


    constructor(page: Page) {

        this.page = page;

        this.pageTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }
    async getProductCount() {

        return await this.inventoryItems.count();
    }
    async addProductToCart(productName: string) {

        const product = this.page.locator('.inventory_item').filter({ hasText: productName });

        await product.locator('button').click();
    }

    async openCart() {

        await this.cartIcon.click();
    }

}