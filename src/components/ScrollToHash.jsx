import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Replicates native anchor behaviour: scroll to the hash target after navigation,
// or jump to the top when navigating to a plain route.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
