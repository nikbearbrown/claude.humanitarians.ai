# Optional Google Analytics preview

Site: `claude.humanitarians.ai`. GA4 web measurement ID: `G-X79V5TCHN4`.

Disabled by default. No tag or tracking request is made without
`NEXT_PUBLIC_ENABLE_GOOGLE_ANALYTICS=true`, the exact HTTPS hostname, an
allowlisted route, and an affirmative consent choice. Real Vercel previews,
localhost, other hostnames, and routes not on the list remain off. Browser
Global Privacy Control and Do Not Track preferences also keep this off.
Existing Vercel Analytics, where present, is separate and unchanged.

GA runs in an isolated, no-referrer sandbox frame, not in the real page's
DOM. It can only receive a fixed public pathname. The explicit page view has
no query, fragment, or referring URL; the site does not supply forms or user
identifiers. Advertising data and personalization are disabled.

Before a separately approved production rollout, confirm that enhanced
measurement, Google signals, advertising links and personalization are off
on this GA4 stream and review the privacy notice. Set the production build
flag only after approval. Confirm collection and browser behavior before
treating reporting as complete; restrictive browsers may block the tag and
these counts are not a census. Turning the flag off and rebuilding disables
the optional tag. The Analytics preference also allows visitors to opt out.

Tests: `node --test tests/ga4-consent.test.mjs`. The test harness intercepts
the Google loader and does not contact Google.
