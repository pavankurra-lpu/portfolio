import { useEffect, useState } from 'react';

export function useSupports3D(): boolean {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const evaluate = () => {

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

      setSupported(hasWebGL);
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
