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

    async openLogin(): Promise<void> {
        await this.loginSignUpLink.click();
        //adding this code to reduce flakiness when tested on other devices
        await this.page.waitForURL(/\/login/i);
    }

}