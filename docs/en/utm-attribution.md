# Campaign UTM tracking

The landing page captures the `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term` parameters.

## How it works

- Attribution is kept only in `sessionStorage` for the current session.
- An attributed visit is recorded the first time a page is viewed for that campaign.
- A click on a "Start a pilot" button is recorded as a conversion.
- Events are stored in the Payload `attribution-events` collection.
- No IP address, personal data or persistent cookie is stored.

Aggregated results are visible in the back office: `/admin/analytics`.

## Forms and bookings

To attach the attribution to the payload of a future form or booking:

```ts
import { attributionFieldsForSubmission } from "@/lib/attribution";

const payload = {
  ...formValues,
  attribution: attributionFieldsForSubmission(),
};
```

## LinkedIn convention

```text
utm_source=linkedin
utm_medium=social
utm_campaign=beta-2026
utm_content=<post-identifier>
```

Example:

```text
https://aegis-ai.fr/fr?utm_source=linkedin&utm_medium=social&utm_campaign=beta-2026&utm_content=post-01
```
