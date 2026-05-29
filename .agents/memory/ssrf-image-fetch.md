---
name: Server-side image URL fetch (SSRF)
description: How and why server-side fetching of user-supplied image URLs must be hardened in this project.
---

Any API endpoint that downloads a user/client-supplied URL server-side (e.g. the decompose-image endpoint that accepts `{imageUrl}`) must be SSRF-hardened before shipping.

**Why:** A bare `fetch(userUrl)` with only a `^https?://` scheme check lets a caller reach internal services — loopback (127.0.0.1), RFC1918 ranges, link-local, and especially the cloud metadata endpoint (169.254.169.254). Code review flagged this as a serious vulnerability.

**How to apply:**
- Parse the URL, allow only http/https.
- DNS-resolve the hostname and reject if any resolved IP is private/loopback/link-local/ULA/CGNAT (cover IPv4, IPv6, and IPv4-mapped IPv6).
- Follow redirects manually (`redirect: "manual"`) and re-validate the host on every hop (cap hops, ~3).
- Add a request timeout (`AbortSignal.timeout`) and enforce a byte/size limit (check Content-Length and the actual buffer).
- Many image hosts (Wikimedia, some museum CDNs) reject requests without a `User-Agent` header — set one.
