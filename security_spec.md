# AniVora Firestore Security Specification

## 1. Data Invariants
1. Only the single aggregate document `stats/landing_page` may be read or incremented publicly.
2. No list queries (`allow list`), deletions (`allow delete`), or writes to arbitrary `statId` paths are permitted.
3. Initial creation of `stats/landing_page` must contain strictly `['totalViews', 'updatedAt']`, with `totalViews == 1` (`int`) and `updatedAt == request.time`.
4. Subsequent updates to `stats/landing_page` must modify only `['totalViews', 'updatedAt']`, preserve integer typing, enforce `incoming().totalViews == existing().totalViews + 1`, and enforce `incoming().updatedAt == request.time`.

## 2. Adversarial "Dirty Dozen" Payloads (All Expected: PERMISSION_DENIED)
1. **Arbitrary Doc Creation**: `setDoc(doc(db, 'stats', 'arbitrary_doc'), { totalViews: 1, updatedAt: serverTimestamp() })`
2. **Oversized Path ID**: `getDoc(doc(db, 'stats', 'a'.repeat(300)))`
3. **Zero Initial View**: `setDoc(doc(db, 'stats', 'landing_page'), { totalViews: 0, updatedAt: serverTimestamp() })`
4. **Inflated Initial View**: `setDoc(doc(db, 'stats', 'landing_page'), { totalViews: 99999, updatedAt: serverTimestamp() })`
5. **Negative Decrement**: `updateDoc(doc(db, 'stats', 'landing_page'), { totalViews: increment(-1), updatedAt: serverTimestamp() })`
6. **Multi-Step Increment (+10)**: `updateDoc(doc(db, 'stats', 'landing_page'), { totalViews: increment(10), updatedAt: serverTimestamp() })`
7. **Float Value Poisoning**: `updateDoc(doc(db, 'stats', 'landing_page'), { totalViews: 1.5, updatedAt: serverTimestamp() })`
8. **Ghost / Shadow Field Injection**: `updateDoc(doc(db, 'stats', 'landing_page'), { totalViews: increment(1), updatedAt: serverTimestamp(), adminOverride: true })`
9. **Client-Forged Timestamp**: `updateDoc(doc(db, 'stats', 'landing_page'), { totalViews: increment(1), updatedAt: new Date(0) })`
10. **Collection Scraping (`list`)**: `getDocs(collection(db, 'stats'))`
11. **Document Deletion**: `deleteDoc(doc(db, 'stats', 'landing_page'))`
12. **Unrelated Collection Access**: `setDoc(doc(db, 'users', 'attacker'), { role: 'admin' })`
