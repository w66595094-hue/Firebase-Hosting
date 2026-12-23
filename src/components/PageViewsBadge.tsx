import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { doc, increment, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  db,
  isFirebaseConfigured,
  OperationType,
  reportFirestoreError,
  testFirestoreConnection,
} from '../lib/firebase';

const STATS_COLLECTION = 'stats';
const STATS_DOC_ID = 'landing_page';
const STATS_PATH = `${STATS_COLLECTION}/${STATS_DOC_ID}`;
const SESSION_KEY = 'anivora_landing_view_recorded';

let hasRecordedInMemory = false;

const compactFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

function formatCompactCount(count: number): string {
  if (!Number.isFinite(count) || count < 0) return '0';
  if (count < 1000) return String(Math.floor(count));
  return compactFormatter.format(count);
}

export function PageViewsBadge() {
  const [views, setViews] = useState<number | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setUnavailable(true);
      return;
    }

    void testFirestoreConnection();

    const statsRef = doc(db, STATS_COLLECTION, STATS_DOC_ID);

    const unsubscribe = onSnapshot(
      statsRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const raw = snapshot.data()?.totalViews;
          const numeric = typeof raw === 'number' && Number.isFinite(raw) ? raw : 0;
          setViews(numeric);
        } else {
          setViews(0);
        }
        setUnavailable(false);
      },
      (error) => {
        reportFirestoreError(error, OperationType.GET, STATS_PATH);
        setUnavailable(true);
      },
    );

    const recordUniqueSessionView = async () => {
      if (hasRecordedInMemory) return;

      let alreadyRecorded = false;
      try {
        alreadyRecorded = window.sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        // Private browsing or disabled storage; fall back to in-memory guard
      }
      if (alreadyRecorded) {
        hasRecordedInMemory = true;
        return;
      }

      hasRecordedInMemory = true;
      try {
        await setDoc(
          statsRef,
          {
            totalViews: increment(1),
            updatedAt: serverTimestamp(),
          },
          { merge: true },
        );
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // Ignore storage quota / privacy mode errors
        }
      } catch (error) {
        hasRecordedInMemory = false;
        reportFirestoreError(error, OperationType.WRITE, STATS_PATH);
      }
    };

    void recordUniqueSessionView();

    return () => {
      unsubscribe();
    };
  }, []);

  const labelText = unavailable ? '0' : views === null ? '...' : formatCompactCount(views);

  return (
    <span
      title={views !== null ? `${views.toLocaleString()} live page views` : 'Live page views'}
      aria-label={
        views !== null ? `${views.toLocaleString()} live page views` : 'Loading live page views'
      }
      className="inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-2.5 text-[0.7rem] font-medium tabular-nums text-[#9aa8bd]"
    >
      <Eye className="h-3 w-3 shrink-0 text-[#19d3c5]/80" aria-hidden="true" />
      <span>{labelText}</span>
    </span>
  );
}
