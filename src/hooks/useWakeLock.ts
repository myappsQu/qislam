"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface WakeLockState {
  isSupported: boolean;
  isActive: boolean;
}

const emptySubscribe = () => () => {};
const getClientSupported = () =>
  typeof navigator !== "undefined" && "wakeLock" in navigator;
const getServerSupported = () => false;

/**
 * Keeps the device screen awake while `enabled` is true using the Screen Wake Lock API.
 * Automatically re-acquires the lock when the page becomes visible again.
 */
export function useWakeLock(enabled: boolean): WakeLockState {
  const isSupported = useSyncExternalStore(
    emptySubscribe,
    getClientSupported,
    getServerSupported
  );
  const [isActive, setIsActive] = useState(false);
  const sentinelRef = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    if (!isSupported || !enabled) {
      return;
    }

    let cancelled = false;

    const releaseSentinel = async () => {
      const current = sentinelRef.current;
      sentinelRef.current = null;
      if (current && !current.released) {
        try {
          await current.release();
        } catch {
          // Ignore release errors when browser already released the lock
        }
      }
      if (!cancelled) {
        setIsActive(false);
      }
    };

    const requestSentinel = async () => {
      if (cancelled || document.visibilityState !== "visible") return;
      if (sentinelRef.current && !sentinelRef.current.released) return;

      try {
        const sentinel = await navigator.wakeLock.request("screen");
        if (cancelled) {
          await sentinel.release().catch(() => {});
          return;
        }
        sentinelRef.current = sentinel;
        setIsActive(true);
        sentinel.addEventListener(
          "release",
          () => {
            if (sentinelRef.current === sentinel) {
              sentinelRef.current = null;
              setIsActive(false);
            }
          },
          { once: true }
        );
      } catch {
        // Browser may deny wake lock (e.g., low battery mode or background tab)
        if (!cancelled) {
          setIsActive(false);
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void requestSentinel();
      } else {
        setIsActive(false);
      }
    };

    void requestSentinel();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      void releaseSentinel();
    };
  }, [enabled, isSupported]);

  return {
    isSupported,
    isActive: isSupported && enabled && isActive,
  };
}
