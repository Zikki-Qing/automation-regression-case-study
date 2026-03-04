# Nightly Regression Test Report

**Run Date:** March 4, 2026, 12:05 AM UTC  
**Environment:** Staging  
**Status:** ✅ Passed

---

## Summary
- **Total Tests:** 12
- **Passed:** 11
- **Failed:** 1
- **Duration:** 12m 34s

---

## Detailed Results

| Test Name | Status | Duration | Screenshot |
| :--- | :---: | :---: | :---: |
| Pivot Transformation: Categorical Data | ✅ Passed | 45s | [N/A] |
| Pivot Transformation: Large Dataset | ✅ Passed | 1m 30s | [N/A] |
| Unpivot Transformation: Flat Table | ✅ Passed | 30s | [N/A] |
| Unpivot Transformation: Nested Columns | ✅ Passed | 55s | [N/A] |
| Regex Filter: Email Validation | ✅ Passed | 20s | [N/A] |
| Regex Filter: Special Characters | ❌ Failed | 25s | [View screenshot](assets/failed_test.png) |
| Drop Columns: Single Column | ✅ Passed | 15s | [N/A] |
| Drop Columns: Multiple Columns | ✅ Passed | 25s | [N/A] |
| Drop Columns: All Columns | ✅ Passed | 30s | [N/A] |
| Regression: Transformation Pipeline | ✅ Passed | 2m 10s | [N/A] |
| Performance: Large Dataset | ✅ Passed | 3m 45s | [N/A] |
| Integration: Backend API | ✅ Passed | 1m 50s | [N/A] |

---

## Analysis: Failure in "Regex Filter: Special Characters"
- **Error:** `Timed out waiting for selector '[data-testid="regex-input"]'`
- **Reason:** The UI element for regex input was not clickable after a recent frontend change.
- **Action:** Fix frontend selector or update test case.
- **Assigned to:** @dev-team

---

## Recommendations
1. Increase test coverage for more edge cases in Regex Filter.
2. Monitor flaky tests with lower duration and consider refactoring wait strategies.
3. Optimize performance tests for faster execution.
