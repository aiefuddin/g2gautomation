# G2G Login & Sign-Up Flow Documentation

## 1. Login Flow

During exploratory testing, the following Login flow was identified:

```text
Landing Page
    ↓
Login / Sign Up
    ↓
Login Page
    ├── Enter Email / Mobile Number
    ├── Enter Password
    └── Click Login
            ↓
    Authentication / Verification
```

The Login page also allows the user to:

- Navigate to Forgot Password.
- Navigate to Sign-Up.
- Toggle password visibility.
- Sign in using third-party authentication such as Google.
- Navigate back to the Landing page.

### Login Validations Observed

| Scenario | Behaviour |
|---|---|
| Empty email / mobile number | Required field validation is displayed |
| Empty password | Required field validation is displayed |
| Both fields empty | Required field validation is displayed |
| Invalid email format | Invalid email / mobile number validation is displayed |
| Invalid credentials | Login is rejected |
| Repeated invalid credentials | Account may be temporarily locked |

---

## 2. Sign-Up Flow

The following Personal Account Sign-Up flow was identified:

```text
Landing Page
    ↓
Login / Sign Up
    ↓
Sign Up
    ↓
Personal Account
    ├── Select Country Code
    ├── Enter Mobile Number
    ├── Complete Human Verification
    ├── Accept Terms & Conditions
    └── Continue
            ↓
    Further Verification / Registration
```

The Sign-Up page also provides:

- Personal and Business account registration.
- Country and country-code selection.
- Navigation back to Login.
- Navigation back to the Landing page.
- Third-party Sign-Up using providers such as Google.

### Sign-Up Validations Observed

| Scenario | Behaviour |
|---|---|
| Empty mobile number | Required field validation is displayed |
| Invalid mobile number | Validation error is displayed |
| Terms & Conditions not accepted | User cannot continue successfully |
| Country code changed | Selected country code is updated |
| Personal / Business tab | User can switch between account types |

---

## 3. Automation Blockers and Limitations

### Human Verification

Human verification was encountered during the Sign-Up flow.

This was not automated or bypassed because it is a production security control. Automation was limited to form behaviour before or around this protected step.

### MFA / OTP

Completing the full authentication or registration happy path requires protected verification such as MFA or OTP.

This was not automated against the live production environment because the automation does not have controlled access to the verification mechanism.

### Production Anti-Abuse Protection

During repeated automated test execution, an `Access Denied` response associated with EdgeSuite was encountered.

Once identified, test execution was stopped and no attempt was made to bypass the protection. Test execution against production was therefore kept lightweight.

### Account Lockout

Repeated invalid login attempts caused a test account to become temporarily locked.

Because this is expected production security behaviour, invalid credential tests were not repeatedly executed against the same account.

### Third-Party Authentication

Google authentication opens an external authentication window.

The automation verifies that the external Google authentication flow is opened successfully but does not attempt to automate the actual Google login process.

---

## 4. Full Automation Strategy in a QA Environment

In a dedicated QA environment, I would request:

- Dedicated automation test accounts that are not linked to real users.
- A controlled method for handling OTP/MFA, such as a fixed test OTP or test-only OTP retrieval API.
- Provider-supported test configuration for CAPTCHA or human verification.
- Whitelisting of trusted automation runners where appropriate.
- APIs for creating, resetting, and cleaning up test data.
- A mechanism to reset locked test accounts.
- A dedicated test identity provider or controlled approach for testing third-party authentication.

This would allow the complete Login and Sign-Up happy paths to be automated without bypassing production security controls or affecting real users.

---

## 5. Summary

The automation focuses on scenarios that can safely be tested against the live production environment, primarily:

- Form validation.
- Negative scenarios.
- Navigation.
- UI behaviour.
- Country-code selection.
- Third-party authentication redirection.

Full end-to-end Login and Sign-Up were deliberately not automated where the flow reached production security boundaries such as human verification, MFA/OTP, account lockout, and anti-abuse protection.

These limitations would be addressed through dedicated test infrastructure in a proper QA environment rather than attempting to bypass production security controls.