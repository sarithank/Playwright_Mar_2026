import {Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

export class CheckoutPage extends BasePage {
    private checkoutTitle: Locator;
    private firstNameInput: Locator;
    private lastNameInput: Locator;
    private postalCodeInput: Locator;
    private continueButton: Locator;
    private cancelButton: Locator;
    private finishButton: Locator;
    private successMessage: Locator;
    private backToProductsButton: Locator;
   // private errorMessage: Locator;


    constructor(page: Page) {
        super(page);
        this.checkoutTitle = page.locator('.title');
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.getByText('Continue');
        this.cancelButton = page.getByText('Cancel');
        this.finishButton = page.getByText('Finish');
        this.successMessage = page.locator('.complete-header');
        this.backToProductsButton = page.getByText('Back to products');

       // this.errorMessage = page.locator('.error-message');
    }
    //check if checkout page is loaded by checking the title
      async isCheckoutPageDisplayed(): Promise<boolean> {
        return await this.checkoutTitle.textContent() === 'Checkout: Your Information';
    }

    //fill checkout information
    async fillCheckoutInformation(firstName:string, lastName:string, postalCode:string){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    //click on continue button
    async clickContinueButton(){
        await this.continueButton.click();  
    }   

    //click on cancel    button
    async clickCancelButton(){
        await this.cancelButton.click();  
    }   

    //click on finish button
    async clickFinishButton(){
        await this.finishButton.click();  
    }

    //click isOverViewPageDisplayed 
    async isOverViewPageDisplayed():Promise<boolean>{
        return this.page.locator('.title').textContent().then(text => text?.trim() === 'Checkout: Overview');
    }

    //clickisSucccessMessageDisplayed
    async isSuccessMessageDisplayed():Promise<boolean>{
        return this.successMessage.isVisible();
    }


    //click on back to products button
    async clickBackToProductsButton(){
        await this.backToProductsButton.click();  
    }   

    //get success message

    // async getSuccessMessage():Promise<string>{
    //     return (await this.successMessage.textContent()) || '';
    // }
    

    //get error message
   /* async getErrorMessage():Promise<string>{
        return this.errorMessage.textContent();
    }*/
}       




