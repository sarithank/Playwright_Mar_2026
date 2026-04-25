import { test as base } from '@playwright/test';
import { PageFactory } from '../pages/pageFactory';   
import { LoginPage } from '../pages/loginpage';
import { ProductPage } from '../pages/productPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';

type pageFixture = {
    loginPage: LoginPage
    productPage: ProductPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    pageFactory: PageFactory;
};

export const test  = base.extend<pageFixture> ({ 
    pageFactory: async ({ page }, use) => {
        const factory = new PageFactory(page);
        await use(factory);
   },
  
   loginPage: async ({ pageFactory }, use) => {
      
    await use(pageFactory.createLoginPage());
  },
  productPage: async ({ pageFactory }, use) => {
     
    await use(pageFactory.createProductPage());
  },
  cartPage: async ({ pageFactory }, use) => {
    
    await use(pageFactory.createCartPage());
  },
  checkoutPage: async ({ pageFactory }, use) => {
    await use(pageFactory.createCheckoutPage());
  } 
});



export { expect } from '@playwright/test';

// npx playwright test tests/products.spec.ts --ui
