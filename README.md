# Automation Regression Testing Case Study

## Project Overview
This repository showcases the design and implementation of an automated regression testing system developed during my software engineering internship. The system was designed to ensure the reliability of critical data transformation workflows in a high-growth product environment.

By automating the verification of core functionalities such as **Pivot**, **Unpivot**, **Regex Filter**, and **Drop Columns**, the system provides nightly feedback to the engineering team, catching regressions early in the development cycle.

---

## Problem
In a fast-moving product development environment, frequent code changes often lead to unintended side effects in existing features. Manual regression testing of complex data transformations was:
- **Time-consuming**: Testing all transformation types manually before each release was not scalable.
- **Error-prone**: Subtle bugs in data processing logic were easily missed by manual inspection.
- **Slow feedback loop**: Developers often discovered regressions days or weeks after the initial code change, increasing the cost of fixing them.

---

## Approach
I designed and implemented an automated testing suite using **Cypress** and **TypeScript**, which includes:
- **Smoke Tests**: A set of lightweight tests that run on every deployment to verify critical core paths (e.g., login, workspace access, and basic UI navigation).
- **Regression Tests**: A comprehensive suite of end-to-end (E2E) tests that run nightly to verify complex data transformations and ensure no new regressions were introduced.

### Key Design Principles:
- **Nightly Execution**: Automated regression runs scheduled via GitHub Actions every 24 hours.
- **Commit-level Smoke Tests**: Fast-running smoke tests can be triggered to verify basic functionality before merging.
- **Modular Test Design**: Test scenarios are structured by functionality (Smoke vs. Regression) for easy maintenance and scalability.
- **Clear Reporting**: Detailed HTML reports with screenshots and video recordings for rapid debugging.
- **Zero Proprietary Code**: This case study demonstrates the *architecture* and *engineering logic* without using any company-specific code.

---

## Testing Strategy
The strategy follows a tiered approach to balance speed and coverage:

### 1. Smoke Tests (Critical Path)
Focuses on the most vital user workflows that *must* work for the product to be functional:
- **Authentication**: Ensuring users can log in and out safely.
- **Project Navigation**: Verifying the core workspace and navigation menu functionality.
- **Basic UI Check**: Confirming that key UI components are rendered correctly.

### 2. Regression Tests (High-Risk Transformations)
The strategy focuses on complex data transformations where logic errors are most likely to occur. Each test case follows a standard pattern:
1. **Input Generation**: Create a controlled dataset for the transformation.
2. **Action Execution**: Perform the transformation (Pivot, Unpivot, etc.) via the UI or API.
3. **Assertion**: Compare the actual output against an expected "Golden Dataset."

---

## CI Design
The system is integrated into a nightly CI pipeline using GitHub Actions. 
- **Trigger**: 
    - **Regression**: Runs every night at 12:00 AM UTC (`cron: '0 0 * * *'`).
    - **Smoke**: Can be triggered on specific branch pushes or manually for immediate feedback.
- **Environment**: Executes tests in a headless browser environment on GitHub-hosted runners (Ubuntu).
- **Artifacts**: Uploads Cypress screenshots and videos on every run for inspection.
- **Feedback Loop**: Alerts are sent to the engineering team if any regression or smoke test failure is detected.

---

## Example Tests
Simplified test structure showing the implementation of high-risk transformation scenarios using Cypress:

### Smoke Test Example:
```typescript
describe('Smoke Tests - Critical Workflows', () => {
  it('should allow user login and navigate to workspace', () => {
    cy.visit('/login');
    cy.get('[data-testid="email-input"]').type('test-user@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();

    // Verify successful login and navigation to the core workspace
    cy.url().should('include', '/workspace');
    cy.get('.nav-sidebar').should('be.visible');
  });
});
```
(See full examples in `examples/smoke.cy.ts`)

### Regression Test Example (Pivot):
```typescript
describe('Regression Tests - Data Transformation', () => {
  it('should correctly apply Pivot transformation', () => {
    cy.visit('/workspace');
    // 1. Configure Pivot: Rows as "Category", Values as "Amount"
    cy.get('[data-testid="pivot-rows"]').select('Category');
    cy.get('[data-testid="pivot-values"]').select('Amount');
    cy.get('[data-testid="apply-button"]').click();

    // 2. Assertion: Verify column headers and data integrity
    cy.get('.table-header').then(($headers) => {
      const texts = $headers.map((i, el) => Cypress.$(el).text()).get();
      expect(texts).to.include('Category_A');
    });
  });
});
```
(See full examples in `examples/transformation.cy.ts`)

---

## Architecture
```mermaid
graph TD
    A[Code Changes] -->|Push/Merge| B[CI Pipeline]
    B --> C{Nightly Trigger}
    C -->|Run| D[Automated E2E Tests]
    D --> E[Test Result Reports]
    E --> F[Developer Feedback Loop]
    F -->|Fix Bugs| A
```

---

## Engineering Learnings
- **Reliability over Quantity**: Focused on high-impact "smoke" tests that cover the most critical user workflows.
- **Handling Flakiness**: Implemented robust retry logic and wait strategies to ensure test stability in dynamic UI environments.
- **Maintainability**: Used the Page Object Model (POM) to decouple test logic from UI selectors, making the suite easier to update as the product evolves.
- **Scaling**: Designed the suite to allow easy addition of new transformation types by following a consistent test template.

---

## Repository Structure
- `architecture/`: Detailed diagrams and explanations of the system design.
- `examples/`: Simplified E2E test examples using Cypress and TypeScript.
- `ci/`: Sample GitHub Actions workflow configuration.
- `reports/`: Example test reports showing successful and failed runs.
- `docs/`: Additional documentation on engineering tradeoffs and strategy.
- `assets/`: Images and diagrams for documentation.
