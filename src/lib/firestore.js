import {
  doc,
  collection,
  addDoc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

// ── Settings ──────────────────────────────────────────────────────────────────

export function subscribeSettings(callback) {
  return onSnapshot(doc(db, 'settings', 'kyubi'), (snap) => {
    if (snap.exists()) {
      callback(snap.data())
    } else {
      callback({ dailyLimitGrams: 250, catName: 'Kyubi' })
    }
  })
}

export async function updateSettings(data) {
  await setDoc(doc(db, 'settings', 'kyubi'), { ...data, updatedAt: serverTimestamp() }, { merge: true })
}

// ── Feedings ──────────────────────────────────────────────────────────────────

export function subscribeTodayFeedings(dateKey, callback) {
  const q = query(
    collection(db, 'feedings'),
    where('dateKey', '==', dateKey),
    orderBy('fedAt', 'asc'),
  )
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  })
}

export function subscribeWeeklyFeedings(startDateKey, callback) {
  const q = query(
    collection(db, 'feedings'),
    where('dateKey', '>=', startDateKey),
    orderBy('dateKey', 'asc'),
    orderBy('fedAt', 'asc'),
  )
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  })
}

export async function deleteFeeding(id) {
  await deleteDoc(doc(db, 'feedings', id))
}

export async function addFeeding(amountGrams, note = '') {
  const dateKey = todayKey()
  await addDoc(collection(db, 'feedings'), {
    amountGrams,
    note,
    fedAt: serverTimestamp(),
    dateKey,
  })
}

// ── Weights ───────────────────────────────────────────────────────────────────

export function subscribeWeights(callback) {
  const q = query(collection(db, 'weights'), orderBy('measuredAt', 'desc'))
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  })
}

export async function addWeight(weightKg, note = '') {
  const dateKey = todayKey()
  await addDoc(collection(db, 'weights'), {
    weightKg,
    note,
    measuredAt: serverTimestamp(),
    dateKey,
  })
}

// ── Helpers ───────────────────────────────────────────────────────────────────

export function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
