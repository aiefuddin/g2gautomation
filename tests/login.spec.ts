import { test, expect } from '../fixtures/page.fixtures';
import { loginData } from '../data/loginData';

test.describe('Login', () => {

    test('TC1 User can navigate to Login page', async ({ 
        page,
        landingPage,
        loginPage
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        //Assert
        await expect(page).toHaveURL(/login/i);

        await expect(loginPage.emailTextbox).toBeVisible();
        await expect(loginPage.passwordTextbox).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();

    });

    //Add pos+ test cases?

    test('TC2 User cannott login with empty email', async ({ 
        page,
        landingPage,
        loginPage
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        //await loginPage.passwordTextbox.fill('Password123');
        //await loginPage.loginButton.click();

        await loginPage.login(
        loginData.emptyEmail.email,
        loginData.emptyEmail.password);

        // Assert
        await expect(loginPage.requiredFieldMessageEmailOrPassword).toBeVisible();
        
    });

    test('TC3 User cannot login with empty password', async ({ 
        page,
        landingPage,
        loginPage
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        await loginPage.login(
        loginData.emptyPassword.email,
        loginData.emptyPassword.password);

        // Assert
        await expect(loginPage.requiredFieldMessageEmailOrPassword).toBeVisible();
        
    });


     test('TC4 User cannot login with both field empty', async ({ 
        page,
        landingPage,
        loginPage
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        //await loginPage.loginButton.click();

        await loginPage.login(
        loginData.emptyCredentials.email,
        loginData.emptyCredentials.password);

        // Assert
        await expect(loginPage.bothRFMEmail).toBeVisible();
        await expect(loginPage.bothRFMPassword).toBeVisible();

        
    });

    test('TC5 User cannot login invalid email format', async ({ 
        page,
        landingPage,
        loginPage
     }) => {

        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        await loginPage.login(
        loginData.invalidEmail.email,
        loginData.invalidEmail.password);

        // Assert
        await expect(loginPage.invalidEmail).toBeVisible();
    });

    //Add invalid credential laters

/*
    test('TC6 User cannot login with invalid combination', async ({ 
        page,
        landingPage,
        loginPage
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        //await loginPage.loginButton.click();

        await loginPage.login(
        loginData.invalidEmailPasswordComb.email,
        loginData.invalidEmailPasswordComb.password);

        // Assert
        await expect(loginPage.invalidEmailPasswordComb).toBeVisible();
        
    });
*/ 

    test('TC7 User can navigate to forgor password', async ({ 
        page,
        landingPage,
        loginPage,
        resetPassword

     }) => {

        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        await loginPage.forgotPasswordLink.click();

    
        // Assert
        await expect(resetPassword.troubleLoggingIn).toBeVisible();
    });

    test('TC8 User can navigate to signup page', async ({ 
        page,
        landingPage,
        loginPage,
        signUp

     }) => {

        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        await loginPage.signUpLink.click();

        await expect(page).toHaveURL(/signup/i);

    
        // Assert
        await expect(signUp.signUpText).toBeVisible();
    });

    test('TC9 User can toggle visibility', async ({ 
        page,
        landingPage,
        loginPage,
        signUp

     }) => {

        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        // Initially hidden
        await expect(loginPage.passwordTextbox).toHaveAttribute('type', 'password');

        // Show password
        await loginPage.passwordHidden.click();

        await expect(loginPage.passwordTextbox).toHaveAttribute('type', 'input');

        // Hide password
        await loginPage.passwordShown.click();

        await expect(loginPage.passwordTextbox).toHaveAttribute('type', 'password');
    });

   
test('TC10 User log in using google account', async ({ 
        page,
        landingPage,
        loginPage
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        const [googlePopup] = await Promise.all([
        page.waitForEvent('popup'),
        loginPage.logInThroughGoogle()
        ]);

        await googlePopup.waitForLoadState();

        await expect(googlePopup).toHaveURL(/accounts\.google\.com/);
        
        
    });

    test('TC11 user navigate back to landing screen', async ({ 
        page,
        landingPage,
        loginPage,
        signUp
     }) => {


        //Act
        await landingPage.goto();
        await landingPage.openLogin();

        //Assert
        await signUp.navigateBackToMenu();

        await expect(page).toHaveURL(/g2g\.com/);
        await expect(landingPage.loginSignUpLink).toBeVisible();
    });

});