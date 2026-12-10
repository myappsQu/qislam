"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

export default function ServiceWorkerRegister() {
  const [updateReady, setUpdateReady] = useState(false);
  const reloadingRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloadTimer: number | undefined;
    let checkInterval: number | undefined;

    const triggerUpdateReload = () => {
      if (reloadingRef.current) return;
      reloadingRef.current = true;
      setUpdateReady(true);
      reloadTimer = window.setTimeout(() => {
        window.location.reload();
      }, 1500);
    };

    const onControllerChange = () => {
      if (hadController) {
        triggerUpdateReload();
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "SW_UPDATED" && hadController) {
        triggerUpdateReload();
      }
    };

    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    navigator.serviceWorker.addEventListener("message", onMessage);

    let activeRegistration: ServiceWorkerRegistration | undefined;

    const checkForUpdate = () => {
      activeRegistration?.update().catch(() => {
        // Ignore network errors during background update check
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        checkForUpdate();
      }
    };

    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((registration) => {
        activeRegistration = registration;

        if (registration.waiting) {
          registration.waiting.postMessage({ type: "SKIP_WAITING" });
        }

        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              installing.postMessage({ type: "SKIP_WAITING" });
            }
          });
        });

        checkInterval = window.setInterval(checkForUpdate, 5 * 60 * 1000);
      })
      .catch(() => {
        // Ignore SW registration failure in unsupported contexts
      });

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      navigator.serviceWorker.removeEventListener("message", onMessage);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (reloadTimer) window.clearTimeout(reloadTimer);
      if (checkInterval) window.clearInterval(checkInterval);
    };
  }, []);

  if (!updateReady) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
    >
      <div
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--accent)",
          color: "var(--text-primary)",
        }}
        className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 shadow-lg"
      >
        <div className="flex items-center gap-2.5">
          <RefreshCw
            className="h-4 w-4 shrink-0 animate-spin"
            style={{ color: "var(--accent)" }}
          />
          <p className="text-xs font-semibold">
            Pembaruan aplikasi tersedia, memperbarui...
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-contrast)",
          }}
          className="shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold"
        >
          Muat Ulang
        </button>
      </div>
    </div>
  );
}
