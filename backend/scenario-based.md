
---

## 1. What are the types of authentication, and how can we implement them in React + Express?

### Authentication vs. authorization

- **Authentication:** Verifies who the user is. Example: checking an email and password.
- **Authorization:** Determines what an authenticated user is allowed to do. Example: a customer can view their own loan application but cannot approve it.

Authentication happens first; authorization checks permissions afterward.

### Common authentication methods

| Method | How it works | Typical use |
|---|---|---|
| Password-based | User supplies username/email and password | Most web applications |
| Session-based | Server creates a session and browser stores a session ID | Traditional web apps |
| JWT/token-based | Server issues a signed token that the client sends with requests | APIs and distributed services |
| OAuth 2.0 / OpenID Connect (OIDC) | Uses an identity provider for delegated access or login | “Sign in with Google,” enterprise SSO |
| Multi-factor authentication (MFA) | Requires two or more different factors | High-security accounts |
| One-time password (OTP) / passwordless | Uses a short-lived code or link | Phone/email verification or login |
| API key | Identifies an application or integration, not normally an individual end user | Service-to-service APIs |
| Client certificate | Uses a certificate to authenticate a client | Some enterprise/service-to-service systems |

These are not all mutually exclusive. For example, an application may use password login plus MFA, then maintain the login using a session cookie or access token.

### Main approaches for a React frontend and Express backend

#### A. Session-based authentication

1. User submits credentials to Express.
2. Server verifies the password.
3. Server creates a session in a session store.
4. Browser receives a session ID in a cookie.
5. Browser sends that cookie with later requests.
6. Express looks up the session and authenticates the user.

The browser normally stores only an opaque session ID; the actual session data stays server-side.

#### B. JWT-based authentication

1. User submits credentials.
2. Express verifies them and issues a signed access token.
3. React sends the token with API requests, commonly as `Authorization: Bearer <token>`.
4. Express verifies the token’s signature and claims, such as expiry.
5. The backend applies authorization checks before returning protected data.

A JWT is typically **signed, not encrypted**. Do not put secrets or sensitive personal data in its payload.

#### C. Access token plus refresh token

- **Access token:** Short-lived credential sent to access protected APIs.
- **Refresh token:** Longer-lived credential used to obtain a new access token without asking the user to log in again.

A common browser design keeps the refresh token in a `Secure`, `HttpOnly` cookie and uses short-lived access tokens. Cookie-based flows must also consider CSRF protection.

### Security checklist

- Hash passwords with a purpose-built password hashing algorithm, such as Argon2id or bcrypt; never store plain-text passwords.
- Use HTTPS.
- Validate authentication and authorization on the backend, not just in React.
- Set appropriate cookie flags: `HttpOnly`, `Secure`, and a suitable `SameSite` policy.
- Consider CSRF defenses when browsers automatically send authentication cookies.
- Protect against XSS; an `HttpOnly` cookie prevents JavaScript from reading the cookie but does not eliminate all XSS risks.
- Validate token signature, expiry, issuer, audience, and permitted algorithm as appropriate.
- Implement logout, expiry, refresh-token rotation/revocation, and session invalidation.
- Apply rate limiting to login and other abuse-prone endpoints.

### When should I choose sessions vs JWT?

| Requirement | Often a good fit |
|---|---|
| Need straightforward server-side logout and revocation | Sessions |
| Server-rendered or traditional web application | Sessions |
| API ecosystem with independently verifying services | JWTs may fit |
| Need current account status and permissions on every request | Either; enforce server-side checks |
| Need to invalidate access immediately | Server-side session/revocation state, or another centralized invalidation strategy |

**Interview takeaway:** JWT is not automatically more secure or scalable than sessions. Choose based on system requirements and how you will manage revocation, storage, and authorization.

---

## 2. How does session authentication work when an application has multiple backend servers?

### The problem with in-memory sessions

Suppose a load balancer distributes requests across three Express servers.

- Server A handles login and stores the session in its own memory.
- The next request goes to Server B.
- Server B cannot find the session because it exists only in Server A's memory.
- The user may appear logged out.

### Solution: shared session store

Use a common session store such as Redis or a suitable database.

```text
Browser
   |
Load balancer
   |---------|---------|
 Server A  Server B  Server C
   |---------|---------|
       Shared Redis
    (session ID -> session)
```

All backend servers use the same session store and compatible session configuration. Any server can look up the session ID and retrieve the session data.

### Other options

- **Sticky sessions:** The load balancer tries to send a user's requests to the same server. This can help in some setups, but it is not a replacement for resilient shared session storage in a distributed system.
- **Database-backed sessions:** A shared database can store sessions, though latency and load characteristics differ from Redis.
- **In-memory sessions:** Usually unsuitable for multi-instance production deployments because sessions are not shared and may disappear on restart.

### Conceptual Express example

```js
app.use(
  session({
    store: sharedRedisSessionStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: true,       // when served over HTTPS
      sameSite: "lax",
      maxAge: 60 * 60 * 1000
    }
  })
);
```

`sharedRedisSessionStore` is a placeholder for a correctly configured Redis session-store adapter. Configure the session middleware and store according to the packages you use.

For a cross-origin React frontend, cookie settings, CORS credentials, and browser cookie policies must be configured consistently. Do not use wildcard CORS origins with credentialed requests.

**Interview answer:** “I would use a shared session store such as Redis. The load balancer can route a request to any backend instance because all instances can retrieve the session from the same central store.”

---

## 3. How can an app keep a user logged in if its access token expires every 5 or 10 minutes?

The key is to distinguish **access-token lifetime** from **login-session lifetime**.

### Example lifecycle

```text
User logs in
    |
Access token: valid for 5 minutes
Refresh token: valid for a longer, controlled period
    |
Access token expires
    |
Client requests a new access token using refresh token
    |
Server validates refresh token and session status
    |
New access token issued (and refresh token rotated, if implemented)
    |
User continues without entering password again
```

A short-lived access token reduces the time window in which a stolen token can be used. The refresh token maintains the session, subject to its own expiry, revocation, and security checks.

This is a general design pattern; do not assume the exact internal implementation of any specific social-media platform.

### Recommended refresh-token practices

1. Store refresh tokens in a protected server-side session/token store, often storing a hash of the token rather than the raw token.
2. In a browser application, consider a `Secure`, `HttpOnly` cookie for the refresh token.
3. Rotate refresh tokens when they are used, where appropriate.
4. Detect reuse of an invalidated refresh token and revoke the affected token family/session when supported by the design.
5. Revoke refresh sessions on logout, password reset, account disablement, or other security events as appropriate.
6. Enforce idle and absolute session lifetime limits.
7. Handle simultaneous refresh requests so that two requests do not accidentally invalidate each other's tokens.
8. Apply CSRF defenses if refresh credentials are carried in cookies.

### What happens when an API returns 401?

A common client strategy is:

1. Make the API request with the access token.
2. If it returns `401` because the token expired, call the refresh endpoint.
3. Retry the original request once with the new access token.
4. If refresh fails, clear the local authenticated state and ask the user to log in again.

Do not endlessly retry 401 responses. Also distinguish expired/invalid authentication from a `403 Forbidden` response, which commonly indicates insufficient permission.

**Interview answer:** “The access token is short-lived, but the user session can last longer through a refresh token. The refresh endpoint validates the refresh token and current session, then issues a new access token. Refresh tokens must be protected, rotated or revoked appropriately, and have expiry limits.”

---

## 4. If a user is deleted from the database while their JWT is still valid, can they access protected routes?

### Short answer

**Yes, potentially.** If the backend only verifies the JWT signature and expiry, the token may remain acceptable until it expires. A JWT does not automatically check whether the user still exists in the database.

For example:
- At 10:00, the user logs in and receives a JWT valid for 10 minutes.
- At 10:05, an administrator deletes or disables the user.
- At 10:06, the JWT is still within its expiry time.

If middleware only checks the JWT, it may accept the request. If middleware also checks the current account state, it can reject it.

### Approach A: Check the user in the database

```js
async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization;

    if (!header?.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required"
      });
    }

    const token = header.slice("Bearer ".length);
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(payload.sub);

    if (!user || user.status !== "active") {
      return res.status(401).json({
        message: "Account is no longer active"
      });
    }

    req.user = user;
    return next();
  } catch (err) {
    if (
      err.name === "TokenExpiredError" ||
      err.name === "JsonWebTokenError"
    ) {
      return res.status(401).json({
        message: "Invalid or expired token"
      });
    }

    return next(err);
  }
}
```

This is a conceptual example. Adapt `User.findById`, status values, error handling, and token validation to your database and application. Also validate the token's intended issuer, audience, and algorithm where applicable.

**Advantage:** Account deletion or disabling can take effect on the next request that performs this check.

**Trade-off:** It adds a database or cache lookup. A cached account status may delay revocation until the cache is refreshed or expires.

### Approach B: Token version

A user record can contain a `tokenVersion` value. The JWT includes the version at issuance. The server compares it with the current user record; incrementing the version invalidates tokens issued with the previous version.

This still requires checking current state (or a cache/centralized state mechanism). If the user is deleted, the missing user must also be rejected.

### Approach C: Revocation/denylist

Include a unique token ID (`jti`) and track revoked tokens until their expiry, or use a centralized session/revocation mechanism. This enables early invalidation but adds state and operational complexity.

### Which approach should I use?

- For sensitive systems, check current account status and permissions at critical authorization points.
- Revoke refresh sessions when the account is disabled or deleted.
- Use short-lived access tokens to limit exposure.
- Use a centralized revocation strategy if immediate invalidation is required without relying only on token expiry.
- Do not trust a role or permission embedded in an old JWT indefinitely if those permissions can change.

**Important distinction:** JWT signature and expiry checks establish that a token passes cryptographic/time checks. They do not, by themselves, prove that the user still exists or remains authorized.

---

## 5. How do I control the cost of an external API that charges Rs. 5 per call?

### Example scenario

A loan application calls an external service to check whether a customer is a defaulter. Each call costs Rs. 5. A rate limiter allows 5 calls per minute.

If that limiter runs independently on three servers or in three regions, the application could permit 15 calls per minute, not 5. A per-IP limit can also be bypassed by requests from different IP addresses.

**Rate limiting controls request frequency. A budget quota controls spending. They are related but different.**

### Layer 1: Centralized global rate limiter

Use a shared Redis-backed limiter or a centralized quota service. Every backend server must consult the same authoritative quota before calling the provider.

```text
Customers in different regions
             |
     Regional API servers
             |
  Shared global quota service
       (e.g. Redis)
             |
    External paid API
```

With a true global limit of 5 calls per minute, all servers together share those 5 calls.

For production, use a proven Redis rate-limiting library or an atomic Redis script. A naive `INCR` followed by a separate expiry operation can have race or failure cases. Be clear about whether the limit is a fixed window, sliding window, or token bucket, because each behaves differently at window boundaries.

### Layer 2: Daily and monthly spending limits

For Rs. 5 per call:

| Quota | Maximum calls | Maximum cost if every call costs Rs. 5 |
|---|---:|---:|
| Per minute | 5 | Rs. 25 per minute |
| Per day | 1,000 | Rs. 5,000 per day |
| Per month | 20,000 | Rs. 100,000 per month |

These are example numbers, not recommended limits for every application.

Before calling the provider:
1. Check the global request-rate quota.
2. Check the daily/monthly spending budget.
3. Atomically reserve quota so concurrent requests cannot overspend.
4. Make the provider request.
5. Record the result, status, and actual cost.

For financial accountability, keep a durable usage ledger in a database. Redis can provide fast admission control, but an expiring counter should not be your only financial record. Define how failed, timed-out, retried, or billed provider requests count toward the budget.

### Layer 3: Cache results

If the same customer's defaulter status was checked recently, reuse the saved result if the provider's terms, business rules, and compliance requirements permit it.

```js
async function getDefaulterStatus(customerId) {
  const key = `defaulter:${customerId}`;

  const cached = await redis.get(key);
  if (cached) {
    return JSON.parse(cached);
  }

  // Reserve global rate/budget quota before the paid call.
  const reservation = await reserveGlobalQuotaAndBudget();

  if (!reservation.allowed) {
    throw new Error("Defaulter-check quota exhausted");
  }

  const result = await externalDefaulterApi.check(customerId);

  await redis.set(key, JSON.stringify(result), {
    EX: 3600 // Example: cache for one hour; choose policy carefully.
  });

  return result;
}
```

This is illustrative, not production-ready. `reserveGlobalQuotaAndBudget()` must be implemented atomically and safely. Add error handling and define how to reconcile reservations if the provider call fails.

Choose cache duration based on how quickly the status can change and whether reuse is allowed. Avoid putting unnecessary sensitive personal data into cache keys or logs. Consider encrypting/protecting cached data and limiting access.

### Layer 4: Idempotency and duplicate-request prevention

A user may double-click Submit, refresh the page, or cause a retry. Two backend servers may also receive the same logical request at nearly the same time.

Use an idempotency key for the logical operation, such as:

```text
loan-application-123:defaulter-check
```

If the same operation is requested again, return the existing result or in-progress status rather than making another paid call. Store the operation state durably or in a shared store with appropriate uniqueness constraints. Use a lock or atomic claim so concurrent requests cannot both initiate the provider call.

Do not rely only on frontend button disabling; clients can retry, and requests can come from multiple devices or servers.

### Layer 5: Dedicated service or queue

For a larger system, put all provider calls behind a dedicated **Defaulter Check Service**. It owns caching, idempotency, quota checks, budgets, provider credentials, retries, and audit records.

If the business flow allows asynchronous checking, a queue such as BullMQ with Redis can process requests at a controlled rate. For loan approval, do not approve a loan merely because a check was queued; track pending, successful, failed, and stale results explicitly.

### Important: multi-region deployment

Independent Redis counters in different regions do not automatically enforce one global limit. All regions must consult one authoritative quota service, or use centrally allocated quota tokens with a carefully designed reallocation process.

If a strict financial cap is required, design for atomic quota reservation and safe failure behavior. Decide what the application should do when the quota service is unavailable: fail closed (do not make the paid call) is safer for cost control, though it can interrupt loan processing.

### Recommended architecture

```text
React frontend
     |
Express API
     |
Defaulter Check Service
     |
     +-- Idempotency / in-progress check
     +-- Cache lookup
     +-- Global rate quota
     +-- Daily/monthly budget reservation
     +-- Provider request
     +-- Result storage + audit ledger
     |
External defaulter service (Rs. 5/call)
```

### Interview answer

“I would use a centralized distributed rate limiter backed by Redis so all application instances and regions share one global quota. I would also enforce daily and monthly spending limits, cache valid results, use idempotency keys and request locking to prevent duplicate paid calls, and put provider access behind a dedicated service. For strict financial control, quota reservation must be atomic and actual usage must be recorded in a durable ledger.”

---

## 6. Quick revision: common interview questions

### Is JWT the same as a session?

No. A session usually stores authentication state on the server and uses a session ID to find it. A JWT carries signed claims that a server can verify. JWT systems can still use server-side state for refresh sessions, revocation, or current account status.

### Does logging out automatically invalidate a JWT?

Not necessarily. If the server only checks signature and expiry, a copied JWT can remain usable until it expires. Logout must invalidate server-side session/refresh state, or use a revocation strategy if immediate invalidation of access tokens is required.

### Can Redis rate limiting alone guarantee a maximum monthly bill?

Not by itself. A rate limiter controls request frequency. A spending quota and durable usage accounting are also needed, and concurrent requests must reserve quota atomically.

### Why isn't per-IP rate limiting enough?

Many users can share an IP, and one user can use different IPs. IP-based limiting is useful for abuse protection but should not be the only global cost-control mechanism.

### Why cache an external API response?

Caching avoids repeated paid calls when a result can safely be reused. The cache lifetime must reflect data freshness, provider terms, and business/compliance requirements.

### What should the backend do when the external provider is unavailable?

Use bounded timeouts and retries, with backoff and jitter where appropriate. Avoid retry storms. Make retries idempotent if supported, record failures, and define whether the loan application remains pending or follows another explicit business rule. Do not silently treat an unavailable defaulter check as a clean result.

---

## 7. Key principles to memorize

1. **Authentication is identity; authorization is permission.**
2. **Shared Redis sessions allow any backend instance to retrieve a user's session.**
3. **Access-token expiry and login-session expiry are different.**
4. **A valid JWT does not guarantee that the user still exists or is still authorized.**
5. **Immediate invalidation requires current server-side state or a revocation mechanism.**
6. **A per-server or per-IP rate limiter is not a global quota.**
7. **Rate limits control frequency; spending budgets control cost.**
8. **Caching and idempotency prevent unnecessary duplicate paid calls.**
9. **Global quota reservation must be atomic when requests can run concurrently.**
10. **Security and business authorization must be enforced on the backend, never only in React.**

---

