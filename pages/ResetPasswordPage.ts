import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';


export class ResetPasswordPage extends BasePage {

    // Header
    readonly troubleLoggingIn: Locator;

    constructor(page: Page) {

        super(page);
        this.troubleLoggingIn = page.getByText('Trouble logging in?');

    }

};