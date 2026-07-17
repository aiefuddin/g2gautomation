import { test as base, expect } from '@playwright/test';

import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';
import { SignUpPage } from '../pages/SignUpPage';

type PageFixtures = {
    landingPage: LandingPage;
    loginPage: LoginPage;
    resetPassword: ResetPasswordPage;
    signUp: SignUpPage;
};

export const test = base.extend<PageFixtures>({

    landingPage: async ({ page }, use) => {
        await use(new LandingPage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    resetPassword: async ({ page }, use) => {
        await use(new ResetPasswordPage(page));
    },

    signUp: async ({ page }, use) => {
        await use(new SignUpPage(page));
    },


});

export { expect };