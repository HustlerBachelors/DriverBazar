# DriverBazar Firestore Security Specification

## 1. Data Invariants
- All user-owned documents (`users`, `subscriptions`, `bookings`, `jobPosts`, `driverApplications`, `reviews`) must enforce `userId == request.auth.uid` (or document ID `== request.auth.uid` for `users`).
- Document creation and updates must validate strict allowed and required keys via `keys().hasAll(...)` and `keys().hasOnly(...)` / `affectedKeys().hasOnly(...)` to block shadow fields.
- All string fields must carry explicit `.size()` bounds and all IDs must match `^[a-zA-Z0-9_\\-]+$`.
- Timestamps (`createdAt`, `updatedAt`) must equal `request.time`.
- Users with PII (`users`, `bookings`, `jobPosts`, `driverApplications`, `subscriptions`) cannot be read by non-owners; `allow list` rules strictly evaluate `resource.data.userId == request.auth.uid`.
- Terminal statuses (`Cancelled` on bookings, `filled` on jobPosts) block further state transitions.
- Admin overrides require an explicit document in `/admins/$(request.auth.uid)` or verified bootstrap admin email (`thafazzalislamthamed@gmail.com` with `email_verified == true`).

## 2. Adversarial Payloads Blocked (Return PERMISSION_DENIED)
1. **Unauthenticated booking write**: `{ "userId": "u1", "type": "single-ride" }` with `auth == null` -> Denied.
2. **Identity spoofing on booking**: `auth.uid == "u1"`, payload sets `userId: "u2"` -> Denied.
3. **Ghost field injection on user profile**: `{ "uid": "u1", "isAdmin": true, ... }` -> Denied by `keys().hasOnly(...)`.
4. **Cross-user PII read on `/users/{otherId}`**: `auth.uid == "u1"` reading `/users/u2` -> Denied.
5. **Unbounded list query scraping on `/bookings`**: `list` query without `where("userId", "==", uid)` -> Denied by `resource.data.userId == request.auth.uid`.
6. **Client-forged timestamp**: `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` -> Denied.
7. **Oversized ID poisoning**: `bookingId` length > 128 or invalid chars `../admin` -> Denied by `isValidId()`.
8. **Invalid subscription amount**: `{ "amountBdt": 0, ... }` -> Denied (`amountBdt == 99`).
9. **Rating out of bounds on review**: `{ "rating": 99, ... }` -> Denied (`rating >= 1 && rating <= 5`).
10. **Terminal state bypass**: Updating a `Cancelled` booking back to `Confirmed` -> Denied.
11. **Immutable field tampering**: Changing `createdAt` or `userId` during update -> Denied.
12. **Unverified email write**: `auth.token.email_verified == false` attempting write -> Denied.
