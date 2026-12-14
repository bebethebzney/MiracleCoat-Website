# Security checklist (before launch)
- [ ] Server-side authn/authz on every page and API; deny by default; per-dealer row-level checks (IDOR tests).
- [ ] Passwords: Argon2id or bcrypt (never reversible); breached-password check; min length 12.
- [ ] Sessions: HttpOnly + Secure + SameSite cookie, rotation on login, idle (30 min) and absolute expiry, server-side revoke on logout/password change.
- [ ] Rate limiting + lockout/backoff on login, reset, register; generic error messages (no account enumeration).
- [ ] Email verification and password reset: single-use, short-lived, hashed tokens.
- [ ] CSRF tokens on state-changing requests; strict CORS; security headers (CSP, HSTS, X-Content-Type-Options, frame-ancestors).
- [ ] XSS: escape all output (front end already escapes user text); SQLi: parameterised queries only.
- [ ] Payments: use provider-hosted pages; no card number/CVC in our DB, HTML, JS or logs (SAQ-A scope); provider secret keys only in server environment variables; webhook signature verification; idempotent fulfilment; recompute amounts server-side.
- [ ] Never trust client price/qty/tier; never mark an order Paid from the browser redirect alone.
- [ ] Admin: separate login, MFA, IP/role restrictions, audit log that admins cannot disable.
- [ ] Privacy: collect minimum data; privacy policy + data-retention/deletion process; encrypt at rest and in transit; backups.
- [ ] Activity/audit logs for login, order, refund, role and profile changes; alerting.
- [ ] Dependency & secret scanning; remove the test accounts and `?demo` hooks from production.

## V313 additions
- [ ] Analytics: set the real GA4 ID only in production config; keep the placeholder/non-production guards (never load GA on localhost/staging unless `ALLOW_NON_PRODUCTION` is deliberately set).
- [ ] Publish `terms.html` only after legal approval; keep `noindex` until launch, then follow the open/keep-noindex lists in `HANDOVER_V313.md` §9 (add `X-Robots-Tag: noindex` for authenticated areas).
- [ ] Confirm the official domain and email domain before launch (`miraclecoat-usa.com` vs `miraclecoatusa.com` are both in the code) — wrong mail domain affects SPF/DKIM and password-reset mail.