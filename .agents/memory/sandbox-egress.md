---
name: Dev sandbox egress quirk
description: Some external image hosts are unreachable from the dev sandbox but work in deployment.
---

The Replit dev sandbox blocks/garbles egress to some external image hosts. Wikimedia upload URLs return HTTP 400 with `content-type: text/html` even with a valid User-Agent, both via curl and via the app's server fetch.

**Why:** This is an environment network restriction, not an application bug. It produces misleading "Could not fetch image" errors during local testing.

**How to apply:** When validating a server-side image-fetch path locally, use a permissive host like `https://picsum.photos/seed/<x>/400` (returns 200 image/jpeg, exercises the redirect path too). Real museum/Wikimedia hosts will resolve correctly from the deployed environment.
