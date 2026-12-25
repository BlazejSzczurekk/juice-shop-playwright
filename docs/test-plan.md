# Test Plan - OWASP Juice Shop (Auth, Search & Cart Modules)

**Version:** 1.0  
**Author:** Błażej Szczurek 
**Status:** Active  

## 1. Objective
Verify the correctness of core business flows in the OWASP Juice Shop application (user authentication, product search, shopping cart management) and the stability of their corresponding REST API endpoints. The test suite serves as a regression safety net executed automatically on every change in the repository.

## 2. Scope

### In Scope
* **REST API (Automated Tests):**
  * User authentication (`POST /rest/user/login`) - valid and invalid credentials, JWT token validation.
  * Product search (`GET /rest/products/search`) - valid queries, empty results.
  * Inventory and product availability endpoints.
* **UI / E2E (Automated & Manual Tests):**
  * User login and logout flows.
  * Product listing browsing and search.
  * Adding products to the cart and updating quantities *(E2E test currently excluded from CI due to a known race condition)*.
* **Manual & Exploratory Testing:**
  * Form validation edge cases (empty fields, invalid email format).
  * UI behavior and responsiveness during shopping cart updates.

### Out of Scope
* Performance and load testing.
* Full security / penetration testing - this project focuses on functional QA and API validation.
* Payment gateway integrations.

## 3. Test Approach & Strategy
* **Test Pyramid (API First):** Core backend logic is covered by fast API tests written in Playwright. They act as the first line of defense on every commit.
* **UI Automation:** Critical user paths are implemented using Playwright with TypeScript and the Page Object Model (POM) pattern to separate locators and page actions from test assertions.
* **Flaky Test Management:** Tests susceptible to race conditions (e.g., the shopping cart E2E test) are temporarily isolated from the main CI pipeline until fixed, keeping GitHub Actions build signals reliable.
* **Manual Testing:** Used for exploratory testing, edge-case checks, and manually verifying bug fixes.

## 4. Test Environment, Tools & Test Data

### Tools & Stack
| Process / Layer | Tool |
| :--- | :--- |
| Test Automation (E2E & API) | Playwright + TypeScript |
| CI/CD Pipeline | GitHub Actions |
| Private Network Access | Tailscale (OAuth Client ) |
| Debugging & Inspection | Chrome DevTools, Playwright Trace Viewer |
| Documentation & Defect Logging | Markdown (`docs/`) |

### Supported Browser & Environment
| Component | Specification |
| :--- | :--- |
| Application Under Test (AUT) | OWASP Juice Shop (self-hosted instance) |
| Browser | Chromium Latest |
| OS (CI Runner) | Ubuntu Latest |
| Test Data & Secrets | Stored locally in `.env` and remotely in GitHub Secrets (`BASE_URL`, `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`)|

## 5. Entry & Exit Criteria

### Entry Criteria
* The Juice Shop instance is reachable over Tailscale.
* Environment variables are properly configured.
* No critical infrastructure blockers prevent the pipeline from running.

### Exit Criteria
* 100% of automated API tests pass in GitHub Actions (status: `Success`).
* The HTML report (`playwright-report`) is successfully generated and archived as a build artifact.
* Zero open critical defects within the tested scope.

## 6. Defect Severity & Reporting Standards

### Severity Classification
| Severity | Definition |
| :--- | :--- |
| **Critical (Blocker)** | Complete failure of the application or a critical flow (e.g., login, core API down); blocks further testing or causes data loss/corruption. |
| **Major** | Significant malfunction or crash in a non-blocking flow; a workaround exists, but core user experience is degraded. |
| **Minor** | Incorrect, incomplete, or inconsistent behavior that does not block core functionality. |
| **Trivial** | Cosmetic issues that do not affect functionality (typos, minor UI alignment, wording). |

### Required Bug Report Fields
Each defect logged in `docs/bug-reports.md` includes:
* Summary (short, clear title)
* Environment & browser version
* Severity & Priority
* Steps to reproduce
* Expected vs. Actual result
* Frequency / Reproducibility
* Evidence (screenshots, Playwright trace, or API response logs)

## 7. Risks & Mitigation

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| Home lab downtime / network drop | CI pipeline cannot reach the application | 15-minute job timeout + clear error logs in the Tailscale step |
| Shared test state across parallel tests | Flaky E2E results | Temporarily exclude unstable UI test from CI; isolate test data/accounts per test |
| Expired CI access credentials | Pipeline fails to connect to the private network | Replaced single-use auth key with a Tailscale OAuth Client |

## 8. Deliverables
* Automated test suite in the repository (`tests/api/`, `tests/e2e/`).
* QA documentation in `docs/` (`test-plan.md`, `test-cases.md`, `bug-reports.md`).
* HTML test report archived as a GitHub Actions artifact with 14-day retention.
