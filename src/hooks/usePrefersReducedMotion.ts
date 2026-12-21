import { useEffect, useState } from 'react';

// Vraagt aan de browser of de bezoeker "minder beweging" heeft ingesteld.
// Geeft true terug als dat zo is. De hero toont dan een foto in plaats van de video.
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
}

export default usePrefersReducedMotion;
