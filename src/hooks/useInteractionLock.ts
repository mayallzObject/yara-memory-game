import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useInteractionLock
 *
 * Custom React hook to temporarily lock user interactions for a specified duration.
 * Useful for debouncing, preventing rapid repeated actions, or blocking input during animations.
 *
 * @param {number} duration - Lock duration in milliseconds (default: 2000)
 * @returns {object} API:
 *   - locked: boolean — Whether interaction is currently locked
 *   - lock: () => void — Locks interaction for the specified duration
 *   - cancel: () => void — Cancels the lock immediately
 */
export function useInteractionLock(duration: number = 2000) {
  const [locked, setLocked] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * Locks interaction for the specified duration. No-op if already locked.
   */
  const lock = useCallback(() => {
    if (!locked) {
      setLocked(true);
      timerRef.current = setTimeout(() => setLocked(false), duration);
    }
  }, [locked, duration]);

  /**
   * Cancels the lock immediately and clears any pending timeout.
   */
  const cancel = useCallback(() => {
    setLocked(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    },
    []
  );

  return { locked, lock, cancel };
}
