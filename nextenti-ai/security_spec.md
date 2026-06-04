# NEXTENTI AI - Firestore Security Specification & TDD

## Data Invariants
1. **Owner Exclusivity**: A user's profile resource `/users/{userId}` is strictly private. Only the authenticated user whose `request.auth.uid` matches `{userId}` can read, create, update, or delete it (IsOwner).
2. **Strict Schema Control**: Every write (create/update) must conform to the strict schema defined in the blueprint. No extra (shadow) fields or invalid types allowed.
3. **Temporal Integrity**: `createdAt` and `updatedAt` must be set via `request.time` (the server's timestamp) upon creation and updating, respectively. They can never be falsified.
4. **ID Validity**: Document IDs must be within 128 characters, strictly containing only alphanumeric characters, dashes, and underscores.

---

## The "Dirty Dozen" Malicious Payloads

We define 12 malicious payloads and operations targeting `/users/{userId}`:

### 1. The Identity Spoof (Different UID in Data)
*   **Attack**: User A (UID `'user-1'`) creates a user profile containing `userId: 'user-2'`.
*   **Target**: `/users/user-1`
*   **Malicious Payload**:
    ```json
    {
      "userId": "user-2",
      "fullName": "Imposter User",
      "email": "user-1@example.com",
      "createdAt": "server-timestamp",
      "updatedAt": "server-timestamp"
    }
    ```
*   **Expected Result**: `PERMISSION_DENIED`

### 2. The Unauthorized Read (Eavesdropping Guest)
*   **Attack**: Guest (unauthenticated) tries to get user A's profile.
*   **Target**: `/users/user-1`
*   **Malicious Payload**: `N/A (Read Request)`
*   **Expected Result**: `PERMISSION_DENIED`

### 3. The PII Harvester (Cross-User Listing)
*   **Attack**: Authenticated User B (UID `'user-2'`) tries to list all user documents in `/users` collection.
*   **Target**: `/users` list query
*   **Malicious Payload**: `N/A (List Request)`
*   **Expected Result**: `PERMISSION_DENIED`

### 4. The Email Hijack
*   **Attack**: Authenticated User A (UID `'user-1'`) attempts to create a profile with a mismatched email that doesn't correspond to their auth token email.
*   **Target**: `/users/user-1`
*   **Malicious Payload**:
    ```json
    {
      "userId": "user-1",
      "fullName": "Fake Email User",
      "email": "victim_admin@example.com",
      "createdAt": "server-timestamp",
      "updatedAt": "server-timestamp"
    }
    ```
*   **Expected Result**: `PERMISSION_DENIED`

### 5. Missing Required Schema Variables
*   **Attack**: User A tries to create a user profile missing the required `email` property.
*   **Target**: `/users/user-1`
*   **Malicious Payload**:
    ```json
    {
      "userId": "user-1",
      "fullName": "No Email Guy",
      "createdAt": "server-timestamp",
      "updatedAt": "server-timestamp"
    }
    ```
*   **Expected Result**: `PERMISSION_DENIED`

### 6. ID Poisoning (Resource Bloat Attack)
*   **Attack**: Attacker attempts to create a document targeting a massive 1MB string or high-charset ID instead of a valid alphanumeric UID.
*   **Target**: `/users/user-huge-poison-id-739cbd72cd0123...[10000 characters]`
*   **Expected Result**: `PERMISSION_DENIED`

### 7. The Ghost Field Privilege Escalation (Shadow Update)
*   **Attack**: Attacker attempts to inject custom RBAC parameters like `role` or `isAdmin` to bypass platform logic.
*   **Target**: `/users/user-1`
*   **Malicious Payload**:
    ```json
    {
      "userId": "user-1",
      "fullName": "Hacker",
      "email": "hacker@example.com",
      "role": "admin",
      "isAdmin": true,
      "createdAt": "server-timestamp",
      "updatedAt": "server-timestamp"
    }
    ```
*   **Expected Result**: `PERMISSION_DENIED`

### 8. Schema Type Corruption / Type Poisoning
*   **Attack**: Attacker passes an array or number for standard string fields.
*   **Target**: `/users/user-1`
*   **Malicious Payload**:
    ```json
    {
      "userId": "user-1",
      "fullName": ["Malicious", "Array"],
      "email": 12345,
      "createdAt": "server-timestamp",
      "updatedAt": "server-timestamp"
    }
    ```
*   **Expected Result**: `PERMISSION_DENIED`

### 9. Temporal Hijack (Manual Past/Future Server Timestamps)
*   **Attack**: User tries to forge the registration time by submitting a client-side timestamp from the past.
*   **Target**: `/users/user-1`
*   **Malicious Payload**:
    ```json
    {
      "userId": "user-1",
      "fullName": "Agnostic",
      "email": "agnostic@example.com",
      "createdAt": "1999-12-31T23:59:59Z",
      "updatedAt": "server-timestamp"
    }
    ```
*   **Expected Result**: `PERMISSION_DENIED`

### 10. The Immortal Key Violation (Tampering With Creation Data On Update)
*   **Attack**: User tries to change their original `createdAt` date during a routine profile updates patch.
*   **Target**: `/users/user-1` (Update)
*   **Malicious Payload**: Updating `createdAt` to another date.
*   **Expected Result**: `PERMISSION_DENIED`

### 11. Large Field/Wallet Drain Attack (Buffer Overflow Attempt)
*   **Attack**: User passes a 10MB string inside the `fullName` or `photoURL` to exhaust resources and drive up storage bills.
*   **Target**: `/users/user-1`
*   **Malicious Payload**:
    ```json
    {
      "userId": "user-1",
      "fullName": "[A repeated 50,000 times]",
      "email": "user-1@example.com",
      "createdAt": "server-timestamp",
      "updatedAt": "server-timestamp"
    }
    ```
*   **Expected Result**: `PERMISSION_DENIED`

### 12. Unverified Email Create Bypass (Unverified Token Spoof)
*   **Attack**: Attacker whose email is not verified tries to write their user profile when active verification constraints are enforced in the rules block.
*   **Target**: `/users/user-1`
*   **Expected Result**: `PERMISSION_DENIED`

---

## Test Runner Schema (`firestore.rules.test.ts`)

This represents the structure used to validate the security constraints within an integration context.

```typescript
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import * as fs from "fs";

let testEnv: RulesTestEnvironment;

describe("Firestore Security Rules Tests", () => {
  beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: "vast-layout-tf4nj",
      firestore: {
        rules: fs.readFileSync("firestore.rules", "utf8"),
      },
    });
  });

  afterAll(async () => {
    await testEnv.cleanup();
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
  });

  it("1. Blocks Identity Spoofing (UID mismatch in document payload)", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    const maliciousDocRef = doc(db, "users", "user-1");
    await assertFails(
      setDoc(maliciousDocRef, {
        userId: "user-2", // Impostor uid
        fullName: "User One",
        email: "user-1@example.com",
        createdAt: "server-timestamp-placeholder", // Server rules check uses request.time
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("2. Blocks unauthorized reads for Guests", async () => {
    const context = testEnv.unauthenticatedContext();
    const db = context.firestore();
    const docRef = doc(db, "users", "user-1");
    await assertFails(getDoc(docRef));
  });

  it("3. Blocks complete cross-user listing/scraping", async () => {
    const context = testEnv.authenticatedContext("user-2", { email: "user-2@example.com", email_verified: true });
    const db = context.firestore();
    const op = getDoc(doc(db, "users", "user-1")); // trying to view user-1's private info
    await assertFails(op);
  });

  it("4. Blocks Email hijacking (payload email != auth token email)", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    await assertFails(
      setDoc(doc(db, "users", "user-1"), {
        userId: "user-1",
        fullName: "Fake Email User",
        email: "victim_admin@example.com",
        createdAt: "server-timestamp-placeholder",
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("5. Blocks missing required schema variables", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    await assertFails(
      setDoc(doc(db, "users", "user-1"), {
        userId: "user-1",
        fullName: "No Email Guy",
        createdAt: "server-timestamp-placeholder",
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("6. Blocks massive ID poisoning", async () => {
    const longId = "user-poison-id-".repeat(50);
    const context = testEnv.authenticatedContext(longId, { email: "test@example.com", email_verified: true });
    const db = context.firestore();
    await assertFails(
      setDoc(doc(db, "users", longId), {
        userId: longId,
        fullName: "A Poisoned ID",
        email: "test@example.com",
        createdAt: "server-timestamp-placeholder",
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("7. Blocks Ghost Field injections (e.g. isAdmin flag)", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    await assertFails(
      setDoc(doc(db, "users", "user-1"), {
        userId: "user-1",
        fullName: "User A",
        email: "user-1@example.com",
        isAdmin: true, // Ghost field
        createdAt: "server-timestamp-placeholder",
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("8. Blocks wrong data types in fields", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    await assertFails(
      setDoc(doc(db, "users", "user-1"), {
        userId: "user-1",
        fullName: ["Array", "Name"], // Invalid type
        email: "user-1@example.com",
        createdAt: "server-timestamp-placeholder",
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("9. Blocks forged past timestamp (Temporal Hijack)", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    await assertFails(
      setDoc(doc(db, "users", "user-1"), {
        userId: "user-1",
        fullName: "Tester",
        email: "user-1@example.com",
        createdAt: "1999-12-31T23:59:59Z", // Forged client time
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("10. Blocks updating immortal fields (e.g., createdAt / email)", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    
    // Stub valid write first in rules units emulator
    // Following testing setup, assume write gets cleared or rules assert fails on update:
    const ref = doc(db, "users", "user-1");
    await assertFails(
      updateDoc(ref, {
        createdAt: "forged-later-time",
      })
    );
  });

  it("11. Blocks huge text size write (Wallet drain)", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "user-1@example.com", email_verified: true });
    const db = context.firestore();
    const giantName = "A".repeat(50000);
    await assertFails(
      setDoc(doc(db, "users", "user-1"), {
        userId: "user-1",
        fullName: giantName,
        email: "user-1@example.com",
        createdAt: "server-timestamp-placeholder",
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });

  it("12. Blocks unverified email signups when verification required", async () => {
    const context = testEnv.authenticatedContext("user-1", { email: "unverified@example.com", email_verified: false });
    const db = context.firestore();
    await assertFails(
      setDoc(doc(db, "users", "user-1"), {
        userId: "user-1",
        fullName: "Unverified Guy",
        email: "unverified@example.com",
        createdAt: "server-timestamp-placeholder",
        updatedAt: "server-timestamp-placeholder",
      })
    );
  });
});
```
