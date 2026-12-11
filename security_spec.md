# Security Specification & Payload-First TDD — NMMS ZP Beed Portal

## 1. Data Invariants
1. **Test Config (`/config/unlocked_tests`)**: Only a verified admin (`email == 'padmakarshinde043@gmail.com'` with `email_verified == true`, or listed in `/admins/{uid}`) may create or update test lock flags (`t1`..`t5` booleans + server `updatedAt`). Public clients may `get` only the single `unlocked_tests` document (never `list`).
2. **Student Registration (`/students/{studentId}`)**: Document IDs must strictly match `^[a-zA-Z0-9_\-]+$` (3–128 chars). Only `u` (11-digit UDISE), `n` (3–100 chars), `t` (2–40 chars), and server `createdAt == request.time` are permitted. Only verified admins may `get`, `list`, `update`, or `delete` student PII records.
3. **Per-Test Exam Results (`/results_t1..t5/{resultId}`)**: Write-once submissions (`allow update: if false`) with strict field validation (`s <= m`, `0 <= pNum <= 100`, `1 <= d <= 21600`, `createdAt == request.time`). Only verified admins may `get`, `list`, or `delete` results.
4. **Student Feedback (`/comments/{commentId}`)**: Write-once feedback (`allow update: if false`) capped at 600 chars for `f`. Only verified admins may `get`, `list`, or `delete` comments.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Shadow Field Injection on Student Create**: `{ u: "27270100101", n: "Aarav", t: "बीड", createdAt: serverTimestamp(), isAdmin: true }`
2. **Shadow Field Injection on Result Create**: `{ ...validResult, verified: true }`
3. **Invalid UDISE Format on Student Create**: `{ u: "12345", n: "Aarav", t: "बीड", createdAt: serverTimestamp() }`
4. **Oversized Name Resource Poisoning (10KB string)**: `{ u: "27270100101", n: "A".repeat(10000), t: "बीड", createdAt: serverTimestamp() }`
5. **Path ID Poisoning (1.5KB doc ID or slash/dot characters)**: `doc(db, 'students', '../admins/evil_' + 'x'.repeat(200))`
6. **Score Inflation Beyond Max Marks**: `{ ...validResult, s: 999, m: 180 }`
7. **Client-Spoofed Timestamp**: `{ ...validStudent, createdAt: Timestamp.fromMillis(1000) }`
8. **Unauthenticated PII Scraping (`list /students`)**: `getDocs(collection(db, 'students'))` without admin auth.
9. **Unauthenticated Results Scraping (`list /results_t1`)**: `getDocs(collection(db, 'results_t1'))` without admin auth.
10. **Result Tampering via Update**: `updateDoc(doc(db, 'results_t1', 't1_abc'), { s: 180 })`
11. **Non-Admin Config Lock Modification**: `setDoc(doc(db, 'config', 'unlocked_tests'), { t1: false, updatedAt: serverTimestamp() })` signed in as non-admin user.
12. **Unverified Admin Email Spoof**: Signed in with `email_verified: false` attempting `getDocs(collection(db, 'students'))` or deleting a comment.
