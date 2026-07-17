import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';



export class LoginPage extends BasePage {

    readonly emailTextbox: Locator;
    readonly passwordTextbox: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly signUpLink: Locator;
    readonly passwordHidden: Locator;
    readonly passwordShown: Locator;

    readonly googleSignin: Locator;

    //For valid
    readonly requiredFieldMessageEmailOrPassword: Locator;
    readonly bothRFMEmail: Locator;
    readonly bothRFMPassword: Locator;
    readonly invalidEmail: Locator;
    readonly invalidEmailPasswordComb: Locator;
    readonly laterButton: Locator;






    constructor(page: Page) {

        super(page);

        this.emailTextbox = page.locator('[data-attr="username-input"]');
        this.passwordTextbox = page.locator('.q-field__native').nth(1);
        //this.passwordTextbox =  page.locator('input[type="password"]');

        this.loginButton =  page.getByRole('button', { name: 'Login' })
        this.passwordHidden = page.getByText('visibility_off');
        this.passwordShown = page.getByText('visibility');
        this.laterButton = page.getByRole('button', { name: 'Later' });



        this.forgotPasswordLink = page.getByRole('link', {name: 'Trouble logging in?'});
        this.signUpLink = page.getByRole('link', {name: 'Sign up'});
        
        this.googleSignin = page.locator('button:has(img[src*="social-google.svg"])');        //For validation
        this.requiredFieldMessageEmailOrPassword = page.getByText('This field is required');
        this.bothRFMEmail =  page.getByText('This field is required').first();
        this.bothRFMPassword =  page.getByText('This field is required').nth(1);
        this.invalidEmail = page.getByText('Invalid email');
        this.invalidEmailPasswordComb = page.getByText('Invalid email / mobile number');

    }

    //Navigation
    async navigateToSignUp(): Promise<void> {
        await this.signUpLink.click();
         //adding this code to reduce flakiness when tested on other deviecs
        await this.page.waitForURL(/\/signup/i);
    }


   // Action/Business logic
    async login(email: string, password: string): Promise<void> {
        await this.emailTextbox.fill(email);
        await this.passwordTextbox.fill(password);
        await this.loginButton.click();
    }
    // 5. Helper methods (optional)

    async logInThroughGoogle(){
        await this.googleSignin.click();
    }

    async navigateBackToMenu() {
        await this.laterButton.click();
    }

}