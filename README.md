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
I designed and implemented an automated end-to-end (E2E) regression testing suite using **Cypress** and **TypeScript**. 

### Key Design Principles:
- **Nightly Execution**: Automated runs scheduled via GitHub Actions to detect regressions every 24 hours.
- **Modular Test Design**: Test scenarios are structured by transformation type for easy maintenance and scalability.
- **Clear Reporting**: Detailed HTML reports with screenshots and video recordings for rapid debugging.
- **Zero Proprietary Code**: This case study demonstrates the *architecture* and *engineering logic* without using any company-specific code.

---

## Testing Strategy
The strategy focuses on high-risk data transformations where logic errors are most likely to occur. Each test case follows a standard pattern:
1. **Input Generation**: Create a controlled dataset for the transformation.
2. **Action Execution**: Perform the transformation (Pivot, Unpivot, etc.) via the UI or API.
3. **Assertion**: Compare the actual output against an expected "Golden Dataset."

### Example Scenarios Covered:
- **Pivot**: Verifying that row values are correctly transformed into column headers without data loss.
- **Unpivot**: Ensuring column headers are correctly flattened into row values.
- **Regex Filter**: Testing complex pattern matching and edge cases (e.g., empty strings, special characters).
- **Drop Columns**: Confirming that specified columns are removed while all others remain intact.

---

## CI Design
The system is integrated into a nightly CI pipeline using GitHub Actions. 
- **Trigger**: Runs every night at 12:00 AM UTC (`cron: '0 0 * * *'`).
- **Environment**: Executes tests in a headless browser environment on GitHub-hosted runners (Ubuntu).
- **Artifacts**: Uploads Cypress screenshots and videos on every run for inspection.
- **Feedback Loop**: Alerts are sent to the engineering team if any regression is detected.

---

## Example Tests
Simplified test structure showing the implementation of high-risk transformation scenarios using Cypress:

```typescript
describe('Data Transformation Regression Tests', () => {

  beforeEach(() => {
    cy.visit('/workspace');
  });

  it('should correctly apply Pivot transformation', () => {
    // 1. Upload sample dataset
    // 2. Configure Pivot: Rows as "Category", Values as "Amount"
    cy.get('[data-testid="pivot-rows"]').select('Category');
    cy.get('[data-testid="pivot-values"]').select('Amount');
    cy.get('[data-testid="apply-button"]').click();

    // 3. Assertion: Verify column headers and data integrity
    cy.get('.table-header').then(($headers) => {
      const texts = $headers.map((i, el) => Cypress.$(el).text()).get();
      expect(texts).to.include('Category_A');
    });
  });

  it('should filter data using Regex pattern', () => {
    // 1. Enter email regex pattern
    const emailPattern = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$';
    cy.get('[data-testid="regex-input"]').type(emailPattern);
    cy.get('[data-testid="apply-button"]').click();

    // 2. Assertion: Ensure only rows matching the regex remain
    cy.get('.data-row').should('have.length', 5);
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
