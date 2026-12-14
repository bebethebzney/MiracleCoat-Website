# Payment integration guide (Shop Pay / hosted card checkout)
Current state: **TEST MODE only.** `V243dealer-checkout.html` simulates the provider's hosted page with buttons; no real payment, no card fields.

## Principle
Browser -> our server creates order + provider session -> browser redirected to provider-hosted page -> provider calls our webhook -> server marks order paid -> browser returns to confirmation (which reads status from the server). Secrets live only in server environment variables (e.g. `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SHOPIFY_*`).

## Hosted card payments (e.g. Stripe Checkout) — verify details in current docs
Create a Checkout Session server-side with line items from our DB, success/cancel URLs and an Idempotency-Key; fulfil only on webhook events (`checkout.session.completed`, async success/failure, `checkout.session.expired`) after verifying the signature; store the event id to stay idempotent. Docs: https://docs.stripe.com/payments/checkout , https://docs.stripe.com/checkout/fulfillment

## Shop Pay
Shop Pay via Shopify Commerce Components needs: a Shopify store with Shopify Payments, the Shop sales channel, Storefront/Admin API access, allowed origins/CSP, payment-request session create + submit (idempotency key) and webhooks (`ORDERS_CREATE`, `ORDER_TRANSACTIONS_CREATE`) with reconciliation, since order creation is asynchronous. Shopify Payments is available only in listed countries and requires business verification. Docs: https://shopify.dev/docs/api/commerce-components/pay
Note from the research: the Shop Pay Wallet component is documented for a new Shopify store; confirm feasibility with Shopify before committing.

## What MiracleCoat must provide
Business country and legal entity · Stripe and/or Shopify account (test + live keys, webhook secret) · accepted currencies · shipping-rate source · tax approach · refund/cancel policy · production domain (for allowed origins / redirect URLs).

## V313 note
The UI shows shipping and tax as "To be calculated" (no fake "Free"/0 amounts) and checkout still runs in TEST MODE. The Terms link in checkout now opens `terms.html`, which is a structure-only draft awaiting legal text. Miracle Eternal is not purchasable in the dealer shop yet.