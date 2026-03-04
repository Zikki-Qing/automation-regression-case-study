# CI Configuration

This directory contains information about the Continuous Integration (CI) configuration for the regression and smoke testing suite.

The actual workflow file is located at `.github/workflows/regression-testing.yml` to adhere to GitHub's standard directory structure.

## Workflow Overview
- **Trigger**: 
  - **Nightly Regression**: Runs every night at 12:00 AM UTC (`cron: '0 0 * * *'`).
  - **Smoke Tests**: Configurable to run on every deploy or manually for immediate health checks.
- **Runner**: Executes on `ubuntu-latest`.
- **Steps**:
  1. Checkout code.
  2. Set up Node.js.
  3. Install dependencies.
  4. Run E2E tests (Smoke & Regression) using the Cypress GitHub Action.
  5. Upload test screenshots and videos as artifacts.
  6. (Optional) Send Slack notifications on failure.
