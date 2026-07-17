import { test, expect } from '../fixtures/page.fixtures';
import { loginData } from '../data/loginData';
import { signupData } from '../data/signupData';
import { SignUpPage } from '../pages/SignUpPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Signup', () => {

    test('TC1 User can navigate to Signup page', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();

        //Assert
        await expect(page).toHaveURL(/signup/i);
        await expect(signUp.mobileNumberField).toBeVisible();

    });

    test('TC2 User attempt to contiue w/o mobile number', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();

        //Assert
        await expect(signUp.signUpText).toBeVisible();

        await signUp.tickCheckbox();

        await signUp.continueSignup();
        await expect(signUp.inputFieldRequired).toBeVisible();

    });


    test('TC3 User attempt to contiue with invalid mobile number', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();

        //Assert
        await expect(signUp.signUpText).toBeVisible();
        await signUp.fillMobileNumber(
            signupData.invalidMobileNumber.mobileNumber);

        await signUp.tickCheckbox();
        await signUp.continueSignup();
        await expect(signUp.invalidPhoneNumberErr).toBeVisible();

    });

    test('TC4 User attempt to contiue without checking TnC checkbox', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();

        //Assert
        await expect(signUp.signUpText).toBeVisible();
        await signUp.fillMobileNumber(
            signupData.validPhoneNumber.mobileNumber);

        //await signUp.tickCheckbox();
        await signUp.continueSignup();
        await expect(signUp.inputFieldRequired).toBeVisible();

    });

    test('TC5 user navigate back to login screen', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();

        //Assert
        await expect(signUp.signUpText).toBeVisible();
        await signUp.goToLogin();

        await expect(page).toHaveURL(/login/i);

        await expect(loginPage.emailTextbox).toBeVisible();
        await expect(loginPage.passwordTextbox).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('TC6 user navigate back to landing screen', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();

        //Assert
        await expect(signUp.signUpText).toBeVisible();
        await signUp.navigateBackToMenu();

        await expect(page).toHaveURL(/g2g\.com/);
        await expect(landingPage.loginSignUpLink).toBeVisible();
    });



    test('TC7 user expand the country code', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();

        //Assert
        await expect(signUp.signUpText).toBeVisible();
        await signUp.expandCountryNumberCode();
        await expect(signUp.countryAfghan).toBeVisible();

    });

    test('TC8 User sign up using google account', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();
        await expect(signUp.signUpText).toBeVisible();



        const [googlePopup] = await Promise.all([
        page.waitForEvent('popup'),
        signUp.signUpThroughGoogle()
        ]);

        await googlePopup.waitForLoadState();

        await expect(googlePopup).toHaveURL(/accounts\.google\.com/);
        
        
    });

    test('TC9 User chnage country code', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();
        await expect(signUp.signUpText).toBeVisible();

        await signUp.expandCountryNumberCode();

        await signUp.selectAfghan();
        await expect(signUp.expandCountyCode).toContainText('+93');


    });

    test('TC10 User navigate to Business account sign in tab', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();
        await loginPage.navigateToSignUp();
        await expect(signUp.signUpText).toBeVisible();

        await signUp.switchToBussinessTab();
        await expect(signUp.businessCountryButton).toBeVisible();


    });


});