# CI Configuration

This directory contains information about the Continuous Integration (CI) configuration for the regression testing suite.

The actual workflow file is located at `.github/workflows/regression-testing.yml` to adhere to GitHub's standard directory structure.

## Workflow Overview
- **Trigger**: Runs every night at 12:00 AM UTC (`cron: '0 0 * * *'`).
- **Runner**: Executes on `ubuntu-latest`.
- **Steps**:
  1. Checkout code.
  2. Set up Node.js.
  3. Install dependencies.
  4. Run E2E regression tests using the Cypress GitHub Action.
  5. Upload test screenshots and videos as artifacts.
  7. (Optional) Send Slack notifications on failure.
