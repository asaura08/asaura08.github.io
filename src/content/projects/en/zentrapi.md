---
title: "Zentrapi · Software licensing and device activation"
shortTitle: "Zentrapi"
summary: "I built a multi-tenant platform that determines which features a license grants, how many devices can activate and who can revoke access."
---

## Who can manage a license

In Zentrapi, one person can belong to several organizations with a different role in each. I placed authorization in the FastAPI service. When someone looks up a license, the API checks their permissions and scopes the query to their active organization. The Vue portal uses those permissions to present the available actions. [Organization-scoped license queries](https://github.com/asaura08/Zentrapi/blob/355be2b8ace31bf699c85484bd86de8ed59b488b/backend/src/zentrapi/routes/licenses.py)

## How a device takes a slot

Each plan defines its entitlements and a device limit. Before issuing a signed entitlement, the service checks that the device controls its Ed25519 key. It enforces the limit in the transaction that records the activation. The tests cover a valid activation, a license with every device slot occupied and the rejection of new activations after a license has been revoked. [Activation and revocation tests](https://github.com/asaura08/Zentrapi/blob/355be2b8ace31bf699c85484bd86de8ed59b488b/backend/tests/test_license_activation.py)

## What happens when a billing event arrives

I separated subscription updates from license issuance. A billing event updates the subscription state once, even if it is delivered again. Issuing the license takes a separate, explicit action. [Duplicate delivery test](https://github.com/asaura08/Zentrapi/blob/355be2b8ace31bf699c85484bd86de8ed59b488b/backend/tests/test_billing.py)

The public edition lets visitors explore these flows using a fictional organization. The Stripe integration uses test mode and the screenshots show the demonstration data. [Product tour](https://github.com/asaura08/Zentrapi#product-tour)
