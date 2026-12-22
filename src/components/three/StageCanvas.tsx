import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function hasWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface StageCanvasProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  ariaLabel?: string;
}

export function StageCanvas({
  children,
  fallback,
  className = 'w-full h-64',
  cameraPosition = [0, 0.3, 4.2],
  fov = 40,
  ariaLabel,
}: StageCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [supported, setSupported] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setSupported(hasWebGL());
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // Defer WebGL mount until after initial text paint
    const raf = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!supported || !ready) {
    return (
      <div ref={containerRef} className={className} aria-label={ariaLabel}>
        {fallback}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className} aria-label={ariaLabel}>
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={visible && !reduced ? 'always' : 'demand'}
            camera={{ position: cameraPosition, fov }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.85} />
            <directionalLight position={[4, 6, 5]} intensity={1.25} color="#fff7eb" />
            <directionalLight position={[-4, -2, 3]} intensity={0.45} color="#d8c3a0" />
            {children}
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
