# TestBench | Web Automation Sandbox

A professional playground for E2E automation engineers to practice with Playwright, Selenium, and Cypress.

## Technical Specification: Practice Sandbox (`/practice`)

### Locators (`data-testid`)
| Element | Attribute | Description |
| :--- | :--- | :--- |
| Email Input | `email-input` | Registration form email field |
| Password Input | `password-input` | Registration form password field |
| Email Error | `email-error` | Validation message for email |
| Password Error | `password-error` | Validation message for password |
| Submit Button | `register-button` | Primary action button for registration |
| Success Message | `success-message` | Appears after valid registration |
| Delayed Button | `delayed-action-button` | Appears after 3 seconds of page load |
| Secret Checkbox | `show-secret-checkbox` | Trigger for hidden content |
| Secret Text | `secret-text` | Hidden content revealed after delay |
| Hover Menu | `hover-menu-container` | Container for hover interactions |
| Hover Trigger | `hover-trigger` | Button to trigger hover menu |
| Hover Content | `hover-content` | Menu revealed on hover |

### Validation Rules
- **Email**: Must match standard email regex.
- **Password**: 
  - Minimum 8 characters.
  - At least 1 uppercase letter.
  - At least 1 digit.
- **Button State**: Submit button is `disabled` until all fields pass validation.

### Dynamic Behaviors
1. **Initial Load Delay**: `delayed-action-button` is injected into the DOM exactly 3 seconds after the component mounts.
2. **Async Reveal**: Checking `show-secret-checkbox` triggers a 2-second timeout before `secret-text` is displayed.
3. **Pure CSS/State Hover**: The admin menu items are hidden by default and only become visible when the mouse pointer enters the `hover-menu-container`.

## Python + Playwright Test Scenarios

### Scenario 1: Complex Form Validation
**Goal**: Verify the dynamic disabled state and error messaging.
1. Navigate to `/practice`.
2. Enter an invalid email (e.g., "test@com").
3. Verify `data-testid="email-error"` is visible.
4. Enter a password without an uppercase letter.
5. Verify `data-testid="password-error"` is visible.
6. Verify `data-testid="register-button"` has the `disabled` property.
7. Correct the fields and verify the button becomes enabled.

### Scenario 2: Race Condition (Waiting for Elements)
**Goal**: Test handling of elements that don't exist immediately.
1. Navigate to `/practice`.
2. Attempt to click `data-testid="delayed-action-button"` immediately (should fail if no wait is implemented).
3. Use `page.wait_for_selector("[data-testid='delayed-action-button']", timeout=5000)`.
4. Click the button once it appears.

### Scenario 3: Async Checkbox & Hidden Content
**Goal**: Handle state transitions with intentional delays.
1. Navigate to `/practice`.
2. Click `data-testid="show-secret-checkbox"`.
3. Verify `data-testid="secret-loading"` appears.
4. Verify `data-testid="secret-text"` is NOT visible initially.
5. Wait for `data-testid="secret-text"` to appear.
6. Assert the text contains the string "prefer-data-testid".

---
© 2025 TestBench - Professional QA Sandbox