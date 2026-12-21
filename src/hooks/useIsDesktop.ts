import { useEffect, useState } from 'react';

// Vraagt aan de browser of het scherm minstens 1024 pixels breed is (de "lg"-breedte van Tailwind).
// Geeft true terug op laptop en desktop, false op gsm en tablet.
const QUERY = '(min-width: 1024px)';

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(QUERY).matches);

  useEffect(() => {
    const query = window.matchMedia(QUERY);
    const update = () => setIsDesktop(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

export default useIsDesktop;
