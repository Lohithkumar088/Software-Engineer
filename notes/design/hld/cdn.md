# Content Delivery Networks (CDN)

> **Level:** Intermediate · Understand how edge locations cache content, handle misses and use storage.

## In one line

A CDN serves eligible content from distributed edge locations close to users, fetching from the origin when needed.

## Real-life analogy

A store keeps popular products at local branches and gets rare items from a central warehouse. Local stock is faster to reach, but it must be refreshed when products change.

## Why it exists

Serving every image, script and download from one origin adds network distance and load. A CDN can reduce both, while the origin remains responsible for the source content.

## How it works

Follow an asset request through a cache miss and a later hit.

1. **Route request:** DNS and the CDN's routing direct the client to an appropriate edge location.
2. **Check cache:** The edge looks up the cache key and checks freshness.
3. **Fetch on miss:** If the object is missing or needs revalidation, the edge contacts the origin.
4. **Store response:** Cache eligible responses according to cache headers and policy.
5. **Serve hit:** A later request for the same fresh object can be served from the edge.

## Small example

A browser requests a public image. The first request at an edge may fetch it from the origin; later requests can reuse the cached copy until it expires or is evicted.

```http
Cache-Control: public, max-age=3600
```

This example allows a shared cache to keep a fresh copy for one hour. Actual behavior depends on the CDN configuration and response headers.

## Hands-on: estimate cache storage

Suppose 2,000 frequently requested images average 200 KB each. Their content totals about 400 MB at one edge location if every image is cached there (using decimal units). Multiple locations may hold different copies. Allow for metadata, variants, eviction and traffic distribution; this is not a guarantee of provisioned capacity.

| Term | Meaning |
|---|---|
| Cache key | Identifies a cached response, often using the URL and selected request attributes |
| TTL | How long a response is considered fresh under the applicable policy |
| Origin | The server or storage service holding the source content |
| Invalidation | Removes or marks cached content stale before its normal expiry |

## Real project use

For a course site, cache versioned public images and scripts at the edge. Use new filenames when assets change. Keep personalized responses private unless the cache policy safely separates users.

## Common mistakes

- Treating a CDN as permanent storage; cached objects can be evicted.
- Caching private data under a shared key.
- Including unnecessary query parameters in the key and reducing the hit rate.
- Assuming every request reaches the same edge or that a hit is guaranteed.

## Interview corner

<details><summary>What happens when the edge misses?</summary>
It can fetch from the origin or an upstream cache, then store the response if policy permits. A later fresh hit may avoid the origin.
</details>

<details><summary>How do you update a cached asset?</summary>
Prefer versioned URLs for immutable assets. For mutable URLs, use suitable freshness rules, revalidation or an invalidation mechanism.
</details>

## Quick revision

- Route to an edge, check the key and freshness, then serve or fetch.
- Size the hot working set per location and monitor hit rate and origin traffic.
- Protect private content and plan for stale objects and origin failures.
