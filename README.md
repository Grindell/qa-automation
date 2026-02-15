# TestBench | Web Automation Sandbox

A professional playground for E2E automation engineers to practice with Playwright, Selenium, and Cypress.

## Technical Specification: Advanced Test Laboratory (`/practice`)

This page simulates complex real-world scenarios including validation, mock network latency, and dynamic timing traps.

### Locators (`data-testid`)

| Element | Attribute | Description |
| :--- | :--- | :--- |
| Email Input | `email-input` | Registration email field |
| Password Input | `password-input` | Registration password field |
| Email Error | `email-error` | Validation label for email |
| Password Error | `password-error` | Validation label for password |
| Submit Button | `submit-btn` | Primary action button (disabled until valid) |
| Loading Spinner | `loading-spinner` | Visible for 2s after clicking submit |
| Success Message | `success-msg` | Appears after successful mock registration |
| Server Error | `server-error` | Appears if email is `admin@test.com` |
| Delayed Button | `delayed-button` | Appears exactly 5 seconds after page load |
| Terms Checkbox | `terms-checkbox` | Trigger for terms reveal |
| Terms Block | `terms-block` | Container for terms text (appears after 2s delay) |
| Accept Button | `accept-terms-btn` | Button inside the revealed terms block |
| Confirm Trigger | `confirm-trigger` | Triggers a `window.confirm` dialog |

### Password Validation Rules
The password field implements strict validation:
- **Length**: Minimum 8 characters.
- **Case**: At least one uppercase letter.
- **Digits**: At least one numeric digit.
- **Special**: At least one special character (e.g., `!@#$%^&*`).

### Mock Server Behaviors
1. **Latency**: Clicking "Register" triggers a 2-second `isLoading` state to simulate a slow API.
2. **Success**: Any valid email (except the reserved one) returns a success message.
3. **Collision Error**: Using `admin@test.com` triggers a "User already exists" error.

### Automation Challenges
1. **Waiting for Appearance**: The `delayed-button` requires a dynamic wait (5 seconds).
2. **Hidden Triggers**: The `accept-terms-btn` is hidden behind a checkbox and an async delay.
3. **Dialog Handling**: The `confirm-trigger` requires the test driver to accept/dismiss a native browser dialog.

## Python + Playwright Test Scenarios

### Scenario 1: The "Admin" Collision Edge Case
**Goal**: Verify server-side error simulation.
1. Fill Email with `admin@test.com`.
2. Fill a valid Password (e.g., `Secret123!`).
3. Click `submit-btn`.
4. Assert `loading-spinner` is visible.
5. Wait for `server-error` to appear and verify text matches "User already exists".

### Scenario 2: Async Terms Acceptance
**Goal**: Handle state transitions and visibility.
1. Locate `terms-checkbox` and click it.
2. Wait for `terms-block` to become visible (accounting for the 2s delay).
3. Click `accept-terms-btn`.
4. Verify the block is still visible or check for internal state changes.

### Scenario 3: Browser Dialog Interaction
**Goal**: Handle native JS alerts/confirms.
1. Set up a listener for the `dialog` event in Playwright.
2. Click `confirm-trigger`.
3. Dismiss the dialog via the automation script.
4. Verify the page remains stable after dismissal.

---
© 2025 TestBench - Professional QA Sandbox