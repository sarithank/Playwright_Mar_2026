import {test,expect} from '../fixtures/fixture';

//
test.describe('product page tests', () => {

   // test.beforeAll(async ({ LoginPage }) => {
       test.beforeEach(async ({ loginPage, productPage }) => {
        //const loginPage = pageFactory.createLoginPage();
        await loginPage.navigateTo();
        await loginPage.loginAs('STANDARD_USER');
         // ensure we are on product page
    await expect(productPage.isProductPageLoaded).toBeTruthy();
    });

    test('should display products and verfy product list', async ({productPage }) => {
        await expect(productPage.isProductPageLoaded()).toBeTruthy();
        const count = await productPage.getPoductCount();
        await expect(count).toBeGreaterThan(0);
         await expect(count).toBe(6);
    });

    test('Add products to cart and verify cart count', async ({ productPage}) => {
        await productPage.addProductToCartByIndex(0);
        await productPage.addProductToCartByIndex(1);
        const cartCount = await productPage.getCartItemCount();
        await expect(cartCount).toBe(2);
      //done
    });

    test('Add product by name and verify cart count', async ({ productPage }) => {
        // const productPage = pageFactory.createProductPage();
        await productPage.addProductToCartByName('Sauce Labs Bolt T-Shirt');
        const cartCount = await productPage.getCartItemCount();
        await expect(cartCount).toBe(1);
        //done
    }); 

    test('Remove product by name and verify cart count', async ({ productPage }) => {

       // adding product to cart before removing
       //because we need to ensure that the product is in the cart before we can remove it and verify the cart count
        await productPage.addProductToCartByName('Sauce Labs Bolt T-Shirt');
        // removing product from cart
        await productPage.removeProductFromCartByName('Sauce Labs Bolt T-Shirt');
        const cartCount = await productPage.getCartItemCount();
        await expect(cartCount).toBe(0);
        //done
    });

    test('Add all products to cart and verify cart count', async ({ productPage }) => {
       // const productPage = pageFactory.createProductPage();
        await productPage.addAllProductsToCart();
        const cartCount = await productPage.getCartItemCount();
        await expect(cartCount).toBe(6);
        //done
    });

test('sort products by price low to high and verify sorting', async ({ productPage }) => {
       // const productPage = pageFactory.createProductPage();
        await productPage.sortProductsBy('Price (low to high)');
        const prices = await productPage.getProductPrices();
        const sortedPrices = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(sortedPrices);
    });

    test('Navigate to cart page', async ({ productPage, cartPage }) => {
       // const productPage = pageFactory.createProductPage();
        await productPage.goToCart();
       // const cartPage = pageFactory.createCartPage();
        await expect(await cartPage.isCartPageLoaded()).toBeTruthy();
        ///done
    });

   // test.afterAll(async ({ productPage }) => {
        test.afterEach(async ({ productPage }) => {
       // const productPage = pageFactory.createProductPage();
        await productPage.logout();
    });
});

/// npx playwright test tests/products.spec.ts --project="Google Chrome" --headed --ui

// $env:ENV_ID="dev"; npx playwright test tests/products.spec.ts --project="Google Chrome" --headed --ui 