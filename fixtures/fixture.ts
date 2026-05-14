import { test as base } from '@playwright/test';
import { PageFactory } from '../pages/pageFactory';
import { LoginPage } from '../pages/loginpage';
import { ProductPage } from '../pages/productPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { HerokuAppPage } from '../pages/herokuAppPage';

type PageFixture = {
pageFactory: PageFactory;
 loginPage: LoginPage;
 productPage: ProductPage;
 cartPage: CartPage;
 checkoutPage: CheckoutPage;
  herokuAppPage: HerokuAppPage;
};

export const test = base.extend<PageFixture>({
 pageFactory: async ({ page }, use: (arg: PageFactory) => Promise<void>) => {
    const factory = new PageFactory(page);
    await use(factory);
  },

  loginPage: async ({ pageFactory }, use: (arg: LoginPage) => Promise<void>) => {
      
    await use(pageFactory.createLoginPage());
  },
  productPage: async ({ pageFactory }, use: (arg: ProductPage) => Promise<void>) => {
     
    await use(pageFactory.createProductPage());
  },
  cartPage: async ({ pageFactory }, use: (arg: CartPage) => Promise<void>) => {
    
    await use(pageFactory.createCartPage());
  },
  checkoutPage: async ({ pageFactory }, use: (arg: CheckoutPage) => Promise<void>) => {
    await use(pageFactory.createCheckoutPage());
  }, 
  herokuAppPage: async ({ pageFactory }, use: (arg: HerokuAppPage) => Promise<void>) => {
    await use(pageFactory.createHerokuAppPage());
  }
});



export { expect } from '@playwright/test';

// npx playwright test tests/products.spec.ts --ui
