"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ADMIN_LAST_HIDE_KEY,
  ADMIN_LOGIN_AT_KEY,
  ADMIN_REFRESHING_KEY,
  ADMIN_TAB_SESSION_KEY,
} from "@/lib/auth";

type Router = ReturnType<typeof useRouter>;

function clearAdminTabStorage() {
  sessionStorage.removeItem(ADMIN_TAB_SESSION_KEY);
  sessionStorage.removeItem(ADMIN_LOGIN_AT_KEY);
  sessionStorage.removeItem(ADMIN_LAST_HIDE_KEY);
  sessionStorage.removeItem(ADMIN_REFRESHING_KEY);
}

function establishAdminTabSession() {
  sessionStorage.setItem(ADMIN_TAB_SESSION_KEY, "1");
  sessionStorage.setItem(ADMIN_LOGIN_AT_KEY, Date.now().toString());
  sessionStorage.removeItem(ADMIN_LAST_HIDE_KEY);
  sessionStorage.removeItem(ADMIN_REFRESHING_KEY);
}

function isReloadNavigation() {
  const nav = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  return nav?.type === "reload";
}

function wasTabClosedSinceLogin() {
  const lastHide = sessionStorage.getItem(ADMIN_LAST_HIDE_KEY);
  const loginAt = sessionStorage.getItem(ADMIN_LOGIN_AT_KEY);
  return Boolean(lastHide && loginAt && Number(lastHide) >= Number(loginAt));
}

function forceLogout(router: Router) {
  clearAdminTabStorage();
  fetch("/api/auth/logout", { method: "POST" }).finally(() => {
    router.replace("/admin");
  });
}

function shouldRequireReauth() {
  if (!sessionStorage.getItem(ADMIN_TAB_SESSION_KEY)) return true;
  if (isReloadNavigation()) return false;
  return wasTabClosedSinceLogin();
}

function AdminTabSessionInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialized = useRef(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isRefreshKey =
        event.key === "F5" ||
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "r");
      if (isRefreshKey) {
        sessionStorage.setItem(ADMIN_REFRESHING_KEY, "1");
      }
    };

    const onPageHide = () => {
      if (sessionStorage.getItem(ADMIN_REFRESHING_KEY)) {
        sessionStorage.removeItem(ADMIN_REFRESHING_KEY);
        return;
      }
      sessionStorage.setItem(ADMIN_LAST_HIDE_KEY, Date.now().toString());
      navigator.sendBeacon("/api/auth/logout");
    };

    const onPageShow = (event: PageTransitionEvent) => {
      const restored =
        event.persisted ||
        ("wasDiscarded" in document && document.wasDiscarded === true);

      if (restored || wasTabClosedSinceLogin()) {
        forceLogout(router);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [router]);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    if (searchParams.get("auth") === "1") {
      establishAdminTabSession();
      router.replace(pathname);
      return;
    }

    if (shouldRequireReauth()) {
      forceLogout(router);
    }
  }, [pathname, router, searchParams]);

  return null;
}

export default function AdminTabSession() {
  return (
    <Suspense fallback={null}>
      <AdminTabSessionInner />
    </Suspense>
  );
}

export { clearAdminTabStorage, establishAdminTabSession };
