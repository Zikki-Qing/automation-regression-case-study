# Automation Pipeline Architecture

## System Design
The regression testing system follows a classic automation pipeline architecture, designed for reliability and speed.

### Components:
1. **GitHub Actions Runner**: The execution environment where the tests run.
2. **Cypress E2E Tests**: The test suite itself, written in TypeScript.
3. **Data Assertions**: A core component that compares the transformation output with expected "Golden Files."
4. **Cypress Dashboard/Reporter**: Generates a user-friendly report with detailed logs, screenshots, and video recordings of failures.

### The Feedback Loop:
1. **Developer pushes code** into the repository.
2. **CI pipeline** is triggered every night at 12:00 AM UTC.
3. **Automated E2E tests** execute in a headless Chromium/Firefox/Webkit environment.
4. **Test results** are collected and summarized in an HTML report.
5. **Developer feedback**: If tests fail, developers can access the report to see the exact point of failure, minimizing time-to-fix.

## Design Tradeoffs
### 1. Nightly vs. Commit-level Execution
- **Tradeoff**: Running full regression tests on every commit would slow down development.
- **Decision**: Implemented nightly regression tests to catch deeper issues while maintaining a fast commit-to-merge cycle.

### 2. End-to-End (E2E) vs. Unit Tests
- **Tradeoff**: Unit tests are faster but don't catch UI-to-Backend integration bugs.
- **Decision**: Focused on E2E tests for high-risk transformations to ensure the entire system works as expected from a user perspective.

### 3. Data-Driven Testing
- **Tradeoff**: Hardcoding test cases makes it difficult to add new scenarios.
- **Decision**: Used a data-driven approach where test inputs and expected outputs are stored in separate JSON files, allowing for easy expansion.
