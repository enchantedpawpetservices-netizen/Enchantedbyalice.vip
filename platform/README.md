# Enchanted Paws by Alice — platform development
Existing compiled website remains intact. This branch is not production.
Use a dedicated Firebase project, Firebase Auth, Firestore and server-side Firebase Admin SDK. Never reuse Shelter Relay or tarot credentials.
Initial rules permit only owner-scoped customer and pet profile fields; all booking, payment, availability, agreement and administrative writes remain denied until trusted server endpoints exist.
Planned collections: customers/{uid}/pets/{petId}, services, availability, bookings, agreements, payments, visits, messages. Server validates identity, ownership, prices, scheduling conflicts, agreement versions and Stripe webhook signatures. Store home access secrets separately with restricted access. Do not collect card data directly.
Next: create isolated project, test rules with emulator, build editable portal source, implement authenticated API and transactional slot reservations, then Stripe test checkout and webhook idempotency. No production deployment until end-to-end tests pass.
