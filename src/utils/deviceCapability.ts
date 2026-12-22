import { useEffect, useState } from 'react';

export function useSupports3D(): boolean {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const evaluate = () => {
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      const noReducedMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cores = navigator.hardwareConcurrency ?? 4;
      const decentCpu = cores >= 4;

      let hasWebGL = false;
      try {
        const canvas = document.createElement('canvas');
        hasWebGL = Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
      } catch {
        hasWebGL = false;
      }

      setSupported(isDesktop && noReducedMotion && decentCpu && hasWebGL);
    };

    evaluate();
    const mql = window.matchMedia('(min-width: 768px)');
    const rmql = window.matchMedia('(prefers-reduced-motion: reduce)');
    mql.addEventListener('change', evaluate);
    rmql.addEventListener('change', evaluate);

    return () => {
      mql.removeEventListener('change', evaluate);
      rmql.removeEventListener('change', evaluate);
    };
  }, []);

  return supported;
}
