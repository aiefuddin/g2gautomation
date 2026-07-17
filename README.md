# G2G Login & Sign-Up Playwright Automation

## Overview


This project includes automated tests for Login and Sign-Up functionality for the G2G marketplace using Playwright and TypeScript.

This exercise aims at automating those scenarios that can be legitimately tested against the live production environment while also identifying and documenting areas where end-to-end automation is limited by MFA, OTP verification, anti-abuse mechanisms, and third-party authentication.

Test suite covers such areas as:

- Form validation
- Negative scenarios
- Navigation through authentication forms
- Password visibility behavior
- Selection of country code
- Terms and Conditions validation
- Third-party authentication navigation
- This automation is purposely not trying to **bypass** any production security controls.

For detailed Login and Sign-Up flow analysis, validation observations, automation blockers, and QA environment strategy, see:
[Flow Documentation](./FlowDocumentation.md)

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- `@playwright/test`
- Page Object Model (POM)
- Custom Playwright Fixtures

---

## Project Structure

```text
g2gtest/
├── data/
│   └── loginData.ts
│   └──	signupData.ts
|
├── fixtures/
│   └── page.fixtures.ts
│
├── pages/
│   ├── BasePage.ts
│   ├── LandingPage.ts
│   ├── LoginPage.ts
│   ├── ResetPasswordPage.ts
│   └── SignUpPage.ts
│
├── tests/
│   ├── login.spec.ts
│   └── signup.spec.ts
│
├── .gitignore
├── package.json
├── playwright.config.ts
└── README.md
```

### Folder Description

- `data/` - Contains reusable test data.
- `fixtures/` - Contains custom Playwright fixtures used to provide Page Object instances to tests.
- `pages/` - Contains Page Object classes and reusable page interactions.
- `tests/` - Contains Playwright test specifications grouped by feature.
- `playwright.config.ts` - Contains the Playwright test runner configuration.

---

## Prerequisites

Before running the project, ensure the following is installed:

- Node.js
- npm

---

## Installation

Clone the repository:

```bash
git clone https://github.com/aiefuddin/g2gautomation
```

Navigate into the project directory:

```bash
cd g2gautomation
```

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running the Tests

Run all tests:

```bash
npx playwright test
```

Run only Login tests:

```bash
npx playwright test tests/login.spec.ts
```

Run only Sign-Up tests:

```bash
npx playwright test tests/signup.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test by title:

```bash
npx playwright test -g "test title"
```

View the Playwright HTML report:

```bash
npx playwright show-report
```

> **Note:** Repeated or high-frequency execution may trigger production anti-abuse protections.

---

## Results

[Test results](./TestResult2.png)
[Test execution](./testexecution.mp4)

---

## Test Coverage

### Login

| ID | Test Scenario | Status |
|---|---|---|
| TC1 | User can navigate to Login page | Automated |
| TC2 | User cannot login with empty email | Automated |
| TC3 | User cannot login with empty password | Automated |
| TC4 | User cannot login with both fields empty | Automated |
| TC5 | User cannot login with invalid email format | Automated |
| TC6 | User cannot login with invalid credentials | Skip due to repeating test can cause the account to be blocked/timeout  |
| TC7 | User can navigate to Forgot Password | Automated |
| TC8 | User can navigate to Sign-Up | Automated |
| TC9 | User can toggle password visibility | Automated |
| TC10 | User can navigate to Google authentication | Automated up to third-party authentication |
| TC11 | User can navigate back to the Landing page | Automated |

### Sign-Up

| ID | Test Scenario | Status |
|---|---|---|
| TC1 | User can navigate to Sign-Up page | Automated |
| TC2 | User cannot continue with empty mobile number | Automated |
| TC3 | User cannot continue with invalid mobile number | Automated |
| TC4 | User cannot continue without accepting Terms and Conditions | Automated |
| TC5 | User can navigate to Login page | Automated |
| TC6 | User can navigate back to the Landing page | Automated |
| TC7 | User can select a country code | Automated |
| TC8 | User can navigate to Google authentication | Automated up to third-party authentication |
| TC9 | Selected country code is updated correctly | Automated |
| TC10 | User can navigate to the Business Account Sign-Up tab | Automated |

---

## Automation Prioritization

The automation focuses on scenarios that can be safely executed against a live production environment without bypassing security controls or creating unnecessary production data.

Priority was given to:

- Form-level validation
- Required field validation
- Invalid input handling
- Negative scenarios
- Navigation between authentication flows
- UI behaviour such as password visibility
- Terms and Conditions validation
- Country and country-code selection
- Third-party authentication redirection



---

## Scenarios Deliberately Not Fully Automated

### Successful Login

A full successful login was not included due to 

 - Available account is tied to a personal mobile number
 - Creating dummy account also required mobile number
 - Repeated authentication can trigger production security mechanisms such as temporary account lockout.

In a proper QA environment, a dedicated automation account would be used.

### Successful Sign-Up

A full successful sign-up was not included due to 

 - Sign-Up flow involves security controls (Cloudflare verification)
 - Involves phone verification to Whatssapp

### MFA / OTP Verification

OTP and MFA verification are not automated because they depend on verification mechanisms outside the application UI and require access to a real verification channel.

In a dedicated QA environment, this could be handled using a test OTP mechanism, test API, or other controlled solution provided by the development team.

### Third-Party Authentication

The test suite verifies that selecting Google authentication opens the expected third-party authentication flow.

The actual Google authentication process is not automated because it is controlled by an external authentication provider and may contain its own security and anti-automation mechanisms.

---

## Production Environment Blockers and Observations

### Anti-Abuse Protection

During repeated test execution on  , the production environment returned an `Access Denied` response associated with EdgeSuite.

This occurred when tests were executed repeatedly or at higher frequency.
The protection was treated as a blocker and no attempt was made to bypass or work around it. This blockers can sometimes be observed when executing the test cases through **Test Suites** and never happedn when executing the test cases individually.

As a result, test execution against production should remain lightweight.



### Account Lockout

Repeated invalid login attempts caused the test account to become temporarily locked. This occurence can be ibserved when executing `Login : TC6 User cannot login with invalid credentials`. Hence the test was commented out.

The application displayed a message indicating that the account had been temporarily locked due to excessive login failures.

Because this is expected production security behaviour, the invalid credential scenario should not be executed repeatedly against the same production account.

### Human Verification / Anti-Bot Protection

Human verification was observed during the Sign-Up flow (Clouflare verification, Third-Party Auth).

The automation does not attempt to interact with, bypass, disable, or work around this protection.

Testing stops at the protected boundary where appropriate.

### MFA / OTP

The full Sign-Up flow eventually requires verification that cannot be reliably controlled externally from Playwright against the production environment.

This is documented as a boundary of the live-site automation.

---

## Test Design Decisions


### Test Independence

Each test is designed to run independently and starts from a known state.

Tests do not depend on another test executing successfully beforehand.

This improves reliability and allows individual scenarios to be executed separately.

### Setup and Teardown

I chose not to use `beforeEach` for common navigation in this assessment. Navigation steps are explicitly included in each test so that each scenario remains self-contained and its complete user flow can be understood directly from the test.

Although this introduces some repeated navigation code, it keeps the implementation simple and explicit for the scope of this assessment.

No dedicated teardown was required because the automated scenarios do not create persistent production test data or resources that require cleanup.

Playwright also creates an isolated browser context for each test by default.

---

## Edge Cases and Negative Scenarios Considered

The following scenarios were considered during exploratory testing and automation design:

- Empty email
- Empty password
- Both login fields empty
- Invalid email format
- Invalid login credentials
- Empty mobile number
- Invalid mobile number
- Terms and Conditions not accepted
- Password visibility toggle
- Country code selection and display
- Navigation between Login, Sign-Up, Forgot Password, and Landing pages
- Personal and Business account Sign-Up tabs
- Third-party authentication navigation
- Account lockout after repeated failed login attempts
- Anti-abuse protection during repeated automated execution

Additional data-driven validation could be introduced to test larger sets of invalid email formats, mobile numbers, and country-code combinations.

---

## Future Improvements

Given additional time and access to a dedicated QA environment, the following improvements could be made:

- Implement data-driven testing for multiple invalid email and mobile number combinations.
- Expand Business Account Sign-Up validation coverage.
- Introduce dedicated test accounts and controlled test data.
- Add controlled MFA/OTP automation using QA-specific infrastructure.
- Execute full authentication happy-path scenarios in a non-production environment.
- Introduce environment-specific configuration for QA, staging, and production-safe test execution.
- Refactoring the code to make it more more cleaner for proper readibility,proper code structure and BDD implenetation if needed 

---

## AI Usage

AI assistance was used during the development of this assessment as a supporting tool for:

- Reviewing locator strategies.
- Troubleshooting Playwright errors and test failures.
- Code reviews
- Reviewing possible test scenarios and documentation structure.
- Assisting me in drafting this README.md and FlowDocumentation.md

---

## Additional Documentation

A separate flow documentation file contains:

- Login user flow
- Sign-Up user flow
- Observed validation behaviour
- Automation boundaries
- MFA and OTP considerations
- Anti-abuse protection observations
- Strategy for full end-to-end authentication testing in a dedicated QA environment
