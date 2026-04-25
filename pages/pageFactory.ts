import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { CheckoutPage } from './checkoutPage';
import { CartPage } from './cartPage';          
import { ProductPage } from './productPage';
import { LoginPage } from './loginpage'; 


export class PageFactory {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    //create login page instance    
     createLoginPage(): LoginPage {
        return new LoginPage(this.page);
    }
    // createLoginPage(): BasePage {
    //     return new BasePage(this.page);
    // }
    createCartPage(): CartPage {
        return new CartPage(this.page);
    }
    createCheckoutPage(): CheckoutPage {
        return new CheckoutPage(this.page);
    }
    
    createProductPage(): ProductPage {
        return new ProductPage(this.page);
    }   

    createbasePage(): BasePage {
        return new BasePage(this.page);
    }

}




