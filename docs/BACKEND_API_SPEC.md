# V243 Dealer Portal — Backend API Spec (for the backend developer)
Front end today = mock (sessionStorage/localStorage). Everything below must be enforced SERVER-SIDE; the front-end guard is cosmetic.

## Roles & access
- Roles: `dealer`, `admin`. Every `/dealer/*` page and `/api/*` call checks the session server-side and returns 401 (not signed in) / 403 (wrong role). A dealer may only read/write rows where `dealer_id = session.dealer_id` (return 404 for others' ids).
- Public Dealer Portal page (marketing/apply) stays public; login, shop, cart, checkout, orders, warranty, claims, account, marketing assets are dealer-only. Admin pages are separate (`/admin/*`).

## Endpoints (proposal)
| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth/register | Dealer application (status `pending` until admin approves) |
| POST | /api/auth/login · /logout | Session cookie (HttpOnly, Secure, SameSite=Lax) |
| POST | /api/auth/password/forgot · /reset | One-time, expiring token by email |
| POST | /api/auth/email/verify | Email verification link |
| GET/PATCH | /api/me | Profile (company, contact, phone, address by country) |
| GET/POST/PATCH/DELETE | /api/me/addresses | Address book |
| GET | /api/products | Product + dealer price for the session's tier (price decided by server, never by client) |
| GET/PUT | /api/cart | Server cart (qty validated, price recomputed server-side) |
| POST | /api/checkout/quote | Shipping + tax quote (carrier / tax service) |
| POST | /api/checkout/session | Creates `Order(status=pending, payment=awaiting)` and a provider Checkout Session; returns provider redirect URL. Idempotency-Key header required |
| POST | /api/webhooks/stripe · /shopify | Signature-verified; sets payment status, order -> processing; idempotent |
| GET | /api/orders · /api/orders/:id | Own orders only |
| POST | /api/orders/:id/cancel-request · /refund-request · /messages | Requests reviewed by admin |
| GET | /api/orders/:id/invoice | PDF |
| Admin | /admin/api/orders/:id/status, /tracking, /refund | Status changes, tracking, refunds (audit-logged) |

## Data model (minimum)
Dealer(id, email, password_hash, status, tier, company, contact, phone, address…, email_verified_at) · Address · Order(id, number, dealer_id, status, payment_status, subtotal, shipping, tax, total, currency, ship_to, bill_to, po, provider_ref) · OrderLine(product_id, qty, unit_price, name snapshot) · OrderEvent(order_id, at, actor, event) · PaymentEvent(provider_event_id UNIQUE, type, payload_hash) · AuditLog.
Statuses: Pending, Processing, Shipped, Delivered, Cancelled, Refunded. Payment: Awaiting, Paid, Failed, Refund pending, Refunded.

## Open policy decisions (admin/owner must decide — not invented here)
Shipping rates & carriers · sales tax / resale exemption · ship-to countries and currencies · cancel window · refund rules · net terms · tracking provider · tier price tables for all products.

## V313 additions
- Products: Public catalog now has Miracle Clear (7.8 / 8.8 MIL), Miracle Clear Satin (finish **Satin**), Miracle Eternal, Miracle Phantom, Miracle ColorShield, Miracle Vision. Dealer shop SKUs: `coat` (Clear 8mil), `plus` (Clear 9mil), `m`, `phantom`, `cs`, `vision`; Eternal is not sold in the dealer shop yet (decision pending). Product IDs in orders are immutable; display names may change.
- `GET /api/products` should return `warranty: { type: "years" | "unlimited", years?: number }` — Miracle Eternal is `unlimited` (no term or scope text exists yet; do not invent).
- Warranty / claims (not in the original draft): `POST /api/warranty/register`, `GET /api/warranty/:code` (5-digit card code, unique), `POST /api/warranty/:id/correction`; `POST /api/claims` (attachments), `GET /api/claims`, admin `PATCH /admin/api/claims/:id`.
- Terms acceptance: store accepted terms version + timestamp + IP at dealer registration (`terms_acceptances`), once legal provides a versioned Terms text (`terms.html` is a structure-only draft).
- See `HANDOVER_V313.md` for the full list.