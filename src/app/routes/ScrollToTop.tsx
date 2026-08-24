import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Without this, navigating from a scrolled-down page to a new route keeps
// the previous scroll offset instead of starting at the top, like a normal
// multi-page site would.
export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};
