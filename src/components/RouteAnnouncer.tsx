import { useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";

/**
 * Client-side navigation keeps the document, so the browser neither resets
 * focus nor reads out a new title. Keep the focused content link per history
 * entry so Back and Forward resume where the visitor left off.
 */
export default function RouteAnnouncer() {
  const router = useRouter();
  const [title, setTitle] = useState("");

  useEffect(() => {
    const focusedLinks = new Map<string, string>();
    const remember = router.subscribe("onBeforeNavigate", (event) => {
      const key = event.fromLocation?.state.__TSR_key;
      if (!key || !event.pathChanged) return;
      const href = document.querySelector("main a:focus")?.getAttribute("href");
      if (href) focusedLinks.set(key, href);
      else focusedLinks.delete(key);
    });

    const announce = router.subscribe("onRendered", (event) => {
      // The browser announces the first load. Hash changes stay on the page.
      if (!event.fromLocation || !event.pathChanged) return;
      const main = document.getElementById("main-content");
      const key = event.toLocation.state.__TSR_key;
      const href = key && focusedLinks.get(key);
      const link = href
        ? main?.querySelector<HTMLAnchorElement>(
            `a[href="${CSS.escape(href)}"]`,
          )
        : null;
      (link ?? main)?.focus({ preventScroll: true });
      setTitle(document.title);
    });

    return () => {
      remember();
      announce();
    };
  }, [router]);

  return (
    <p className="sr-only" aria-live="polite" role="status">
      {title}
    </p>
  );
}
