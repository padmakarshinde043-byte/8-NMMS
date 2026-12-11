import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, collection, serverTimestamp, Timestamp } from 'firebase/firestore';
import * as fs from 'node:fs';

async function runSecurityTests() {
  const testEnv = await initializeTestEnvironment({
    projectId: 'mythical-icon-rh7nb',
    firestore: {
      rules: fs.readFileSync('firestore.rules', 'utf8'),
    },
  });

  const anonDb = testEnv.unauthenticatedContext().db();
  const unverifiedAdminDb = testEnv.authenticatedContext('spoof', {
    email: 'padmakarshinde043@gmail.com',
    email_verified: false,
  }).db();
  const verifiedAdminDb = testEnv.authenticatedContext('admin1', {
    email: 'padmakarshinde043@gmail.com',
    email_verified: true,
  }).db();

  // Dirty Dozen checks
  await assertFails(setDoc(doc(anonDb, 'students', '27270100101_a'), { u: '27270100101', n: 'Aarav', t: 'Beed', createdAt: serverTimestamp(), isAdmin: true }));
  await assertFails(setDoc(doc(anonDb, 'results_t1', 't1_27270100101_a'), { u: '27270100101', n: 'Aarav', t: 'Beed', s: 100, m: 180, p: '55.6', pNum: 55.6, st: '10:00', et: '11:00', d: 3600, createdAt: serverTimestamp(), verified: true }));
  await assertFails(setDoc(doc(anonDb, 'students', '12345_a'), { u: '12345', n: 'Aarav', t: 'Beed', createdAt: serverTimestamp() }));
  await assertFails(setDoc(doc(anonDb, 'students', '27270100101_big'), { u: '27270100101', n: 'A'.repeat(10000), t: 'Beed', createdAt: serverTimestamp() }));
  await assertFails(setDoc(doc(anonDb, 'students', 'x'.repeat(200)), { u: '27270100101', n: 'Aarav', t: 'Beed', createdAt: serverTimestamp() }));
  await assertFails(setDoc(doc(anonDb, 'results_t1', 't1_27270100101_b'), { u: '27270100101', n: 'Aarav', t: 'Beed', s: 999, m: 180, p: '555.0', pNum: 100, st: '10:00', et: '11:00', d: 3600, createdAt: serverTimestamp() }));
  await assertFails(setDoc(doc(anonDb, 'students', '27270100101_ts'), { u: '27270100101', n: 'Aarav', t: 'Beed', createdAt: Timestamp.fromMillis(1000) }));
  await assertFails(getDocs(collection(anonDb, 'students')));
  await assertFails(getDocs(collection(anonDb, 'results_t1')));
  await assertFails(updateDoc(doc(anonDb, 'results_t1', 't1_27270100101_a'), { s: 180 }));
  await assertFails(setDoc(doc(anonDb, 'config', 'unlocked_tests'), { t1: false, updatedAt: serverTimestamp() }));
  await assertFails(getDocs(collection(unverifiedAdminDb, 'students')));

  // Positive assertions
  await assertSucceeds(getDoc(doc(anonDb, 'config', 'unlocked_tests')));
  await assertSucceeds(setDoc(doc(anonDb, 'students', '27270100101_aarav'), { u: '27270100101', n: 'Aarav Deshmukh', t: 'Beed', createdAt: serverTimestamp() }));
  await assertSucceeds(getDocs(collection(verifiedAdminDb, 'students')));
  await assertSucceeds(deleteDoc(doc(verifiedAdminDb, 'students', '27270100101_aarav')));

  await testEnv.cleanup();
}

export { runSecurityTests };
