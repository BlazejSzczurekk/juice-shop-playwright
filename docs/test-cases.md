# Test Cases - OWASP Juice Shop (Auth, Search & Cart Modules)

**Related Document:** [Test Plan](./test-plan.md)  
**Environment:** Self-hosted OWASP Juice Shop 
**Browser:** Chromium (Desktop)

---

## Legend
* **Automated (CI):** Executed automatically in GitHub Actions on every push/PR.
* **Excluded (Flaky):** Automated test temporarily excluded from CI due to known instability.
* **Manual:** Verified manually / during exploratory testing.
* **Planned:** Identified case not yet implemented in the test suite.

---

## 1. Authentication Module

| ID | Title | Type | Preconditions | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-AUTH-01 | Login with valid credentials (API) | API | Valid test user exists | Send `POST /rest/user/login` with valid `email` and `password` | HTTP `200 OK`; response contains valid JWT token (`authentication.token`) and matching user email | Automated (CI) |
| TC-AUTH-02 | Login with invalid password (API) | API | Valid test user exists | Send `POST /rest/user/login` with valid `email` and wrong `password` | HTTP `401 Unauthorized`; no JWT token returned | Automated (CI) |
| TC-AUTH-03 | Login with non-existent email (API) | API | - | Send `POST /rest/user/login` with unregistered email | HTTP `401 Unauthorized` | Automated (CI) |
| TC-AUTH-04 | Successful login via UI | E2E | User on login page | Enter valid credentials and click **Log in** | User is redirected to main page; account menu shows logged-in state | Manual / Automated |
| TC-AUTH-05 | Form validation - empty fields / invalid email | Manual | User on login page | Leave email/password empty or enter invalid email format (e.g., `abc@`) | Login button remains disabled or inline validation message is displayed | Manual |
| TC-AUTH-06 | Logout flow | Manual | User is logged in | Open account menu and click **Logout** | Session token is cleared; user is returned to guest state | Manual |

---

## 2. Product Search Module

| ID | Title | Type | Preconditions | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-SRCH-01 | Search with matching keyword (API) | API | Products exist in catalog | Send `GET /rest/products/search?q=apple juice` | HTTP `200 OK`; `data` array contains products matching query | Automated (CI) |
| TC-SRCH-02 | Search with non-matching keyword (API) | API |  | Send `GET /rest/products/search?q=This Product does not exist` | HTTP `200 OK`; `data` array is empty (`[]`) | Automated (CI) |
| TC-SRCH-03 | Search with special characters / SQL wildcard (API) | API | Products exist in catalog | Send `GET /rest/products/search?q=%25` (and compare with `q=%27`) | Special characters are treated literally; API returns `[]` or only matching items without acting as a SQL wildcard | Manual - Failed ([BUG-01](./bug-reports.md)) |
| TC-SRCH-04 | Search products via UI search bar | E2E | User on main page | Type product name into search bar and press `Enter` | Product grid filters to display matching items only | Automated (CI), Covered in TC-CART-01 |
| TC-SRCH-05 | No results state in UI | Manual | User on main page | Search for non-existing item string | Empty state message ("No results found") is displayed cleanly | Manual |

---

## 3. Shopping Cart Module
| ID | Title | Type | Preconditions | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-CART-01 | Add product to basket | E2E | User is on main page; empty basket | Search `Apple Juice (1000ml)`, click **Add to Basket**, open basket | Product row is visible; checkout button is enabled | Excluded (Flaky) |
| TC-CART-02 | Increase / decrease item quantity | E2E | `Apple Juice (1000ml)` in basket | Click `+` to increase, then `-` to decrease quantity | Row text updates to `2`, then back to `1` | Covered in E2E (TC-CART-01) |
| TC-CART-03 | Remove item from basket | E2E | `Apple Juice (1000ml)` in basket | Click delete icon on product row | Product row is no longer visible; checkout button is disabled | Covered in E2E (TC-CART-01) |
| TC-CART-04 | Basket persistence after page reload | Manual | Item in basket | Reload browser page (`F5`) | Basket retains the same items and quantities | Manual |
