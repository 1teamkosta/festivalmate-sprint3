import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { readPage, savePage } from "../utils/pageStorage";

export function useSavePage() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const lastPageKey = useRef<string | null>(null);
  const pageKey = location.key;
  const path = location.pathname;

  useEffect(() => {
    const originalScrollSetting = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = originalScrollSetting;
    };
  }, []);

  useEffect(() => {
    const savedPage = readPage(pageKey);
    const isSamePage = savedPage?.path === path;
    let previousKey = isSamePage ? savedPage.previousKey : undefined;

    if (lastPageKey.current && lastPageKey.current !== pageKey) {
      if (navigationType === "PUSH") {
        previousKey = lastPageKey.current;
      } else if (navigationType === "REPLACE") {
        previousKey = readPage(lastPageKey.current)?.previousKey;
      }
    }

    if (navigationType === "POP" && isSamePage) {
      window.scrollTo(0, savedPage.scrollY);
    }

    lastPageKey.current = pageKey;
    let scrollY = window.scrollY;

    function rememberScroll() {
      scrollY = window.scrollY;
    }

    function saveCurrentPage() {
      savePage(pageKey, { path, scrollY, previousKey });
    }

    saveCurrentPage();
    window.addEventListener("scroll", rememberScroll);
    window.addEventListener("pagehide", saveCurrentPage);

    return () => {
      saveCurrentPage();
      window.removeEventListener("scroll", rememberScroll);
      window.removeEventListener("pagehide", saveCurrentPage);
    };
  }, [pageKey, path, navigationType]);
}
