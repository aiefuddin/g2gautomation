import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';


export class SignUpPage extends BasePage {

    // Header
    readonly signUpText: Locator;
    readonly mobileNumberField: Locator;
    readonly checkBox: Locator;
    readonly continueButton: Locator;

    readonly inputFieldRequired: Locator;
    readonly invalidPhoneNumberErr: Locator;
    readonly logInLink: Locator;
    readonly expandCountyCode: Locator;
    readonly countryAfghan: Locator;
    readonly laterButton: Locator;
    readonly googleSignin: Locator;
    readonly businessTab: Locator;
    readonly businessCountryButton: Locator;


    constructor(page: Page) {

        super(page);
        this.signUpText = page.getByText('Sign up Personal account');
        this.mobileNumberField = page.locator('input[data-attr="mobile-no-national-no-input"]');

        this.checkBox = page.getByRole('checkbox');
        this.googleSignin = page.locator('button:has(img[src*="social-google.svg"])');        //For validation

        this.inputFieldRequired = page.getByText('This field is required');
        this.invalidPhoneNumberErr = page.getByText('Please provide a valid and');

        this.continueButton = page.getByRole('button', { name: 'Continue' });

        this.logInLink = page.getByRole('link', {name: 'Login'});
        this.expandCountyCode = page.getByRole('button', { name: '+' })
        this.countryAfghan = page.getByText('Afghanistan');
        this.laterButton = page.getByRole('button', { name: 'Later' });
        this.businessTab = page.getByRole('tab', { name: 'Business' });
        this.businessCountryButton = page.getByRole('button', { name: 'Business registered country' });
        


    }

    async tickCheckbox() {
        await this.checkBox.click();
    }

     async continueSignup() {
        await this.continueButton.click();
    }

    async fillMobileNumber(mobileNumber: string): Promise<void> {
            await this.mobileNumberField.fill(mobileNumber);
    }

     async goToLogin() {
        await this.logInLink.click();
    }

    async expandCountryNumberCode() {
        await this.expandCountyCode.click();
    }

    async navigateBackToMenu() {
        await this.laterButton.click();
    }
    
    async signUpThroughGoogle(){
        await this.googleSignin.click();
    }

    async selectAfghan(){
        await this.countryAfghan.click();
    }

    async switchToBussinessTab(){
        await this.businessTab.click();
    }
    
};