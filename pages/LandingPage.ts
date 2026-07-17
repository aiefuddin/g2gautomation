import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';


export class LandingPage extends BasePage {

    // Header
    readonly loginSignUpLink: Locator;

    constructor(page: Page) {

        super(page);

        // black signup
        // red
        this.loginSignUpLink = page.getByRole('link', {name: 'Login / Sign Up'});

    }

    async goto() {
        await this.page.goto('/');
    }

    async openLogin() {
        await this.loginSignUpLink.click();
    }

}