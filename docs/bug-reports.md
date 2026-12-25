# Bug Reports - OWASP Juice Shop

**Related Documents:** [Test Plan](./test-plan.md) | [Test Cases](./test-cases.md)  
**Environment:** Self-hosted OWASP Juice Shop (Tailscale)  
**Defect Severity Scale:** Critical | Major | Minor | Trivial *(defined in [Test Plan](./test-plan.md))*

---

## Summary

| ID | Summary | Severity | Status | Component |
| :--- | :--- | :--- | :--- | :--- |
| BUG-01 | Product search API treats `%` (`%25`) as an unescaped SQL wildcard and returns the entire catalog | Minor | Open | REST API (`GET /rest/products/search`) |

---

## BUG-01 - Unescaped SQL Wildcard (`%`) in Product Search API

* **Product:** OWASP Juice Shop (self-hosted instance)
* **Location / Endpoint:** `GET /rest/products/search?q=<query>`
* **Browser / Client:** Chromium (Desktop) - direct API request via browser address bar
* **Severity:** Minor
* **Frequency:** Always (100%)
* **Status:** Open

### Steps to Reproduce
1. Ensure the OWASP Juice Shop instance is running and reachable.
2. Send a direct `GET` request to:  
   `<BASE_URL>/rest/products/search?q=%25`
3. Inspect the HTTP status code and the JSON response body.

### Expected Result
* The server treats `%` as a literal search character (or rejects/sanitizes it gracefully).
* Only products literally containing `%` in their name/description are returned (or an empty array `[]` with HTTP `200 OK`).

### Actual Result
* The server decodes `%25` as `%` and passes it unescaped into the underlying search query (SQL wildcard behavior).
* The API returns HTTP `200 OK` along with the entire product catalog instead of filtering or returning an empty result.

### Additional Notes
* Tested alongside `q=%27` (single quote `'`), which returned an empty array `[]` with no HTTP `500` error on this instance.
* Recommended fix: escape SQL `LIKE` wildcards (`%`, `_`) or use strict literal matching in the search endpoint query builder.

---

## Bug Report Template (for future findings)

```markdown
## BUG-XX - [Short descriptive summary]

* **Product:** OWASP Juice Shop (self-hosted instance)
* **Location / Endpoint:** [UI page or API endpoint]
* **Browser / Client:** [Browser + version / API client]
* **Severity:** [Critical | Major | Minor | Trivial]
* **Frequency:** [Always | Intermittent | Once]
* **Status:** [Open | In Progress | Fixed | Closed]

### Steps to Reproduce
1. ...
2. ...

### Expected Result
* ...

### Actual Result
* ...

### Additional Notes / Attachments
* Screenshots, trace, network response, or logs
