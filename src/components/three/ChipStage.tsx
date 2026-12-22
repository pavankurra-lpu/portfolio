import { lazy, Suspense } from 'react';
import type { ChipMode } from './ChipMascot';

const StageCanvas = lazy(() =>
  import('./StageCanvas').then((m) => ({ default: m.StageCanvas }))
);
const ChipMascot = lazy(() =>
  import('./ChipMascot').then((m) => ({ default: m.ChipMascot }))
);

interface ChipStageProps {
  mode?: ChipMode;
  cheering?: boolean;
  label?: string;
  className?: string;
}

export function ChipStaticFallback({ label }: { label?: string }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 select-none">
      <svg viewBox="0 0 120 110" className="w-28 h-28" aria-hidden="true">
        <ellipse cx="60" cy="64" rx="40" ry="34" fill="#D8C3A0" />
        <rect x="22" y="56" width="76" height="12" rx="6" fill="#B9785A" />
        <rect x="27" y="72" width="66" height="10" rx="5" fill="#56636B" />
        <rect x="44" y="16" width="32" height="12" rx="6" fill="#A8641E" />
        <circle cx="60" cy="22" r="5" fill="#FFE082" />
        <circle cx="46" cy="48" r="8" fill="#FBF9F5" />
        <circle cx="74" cy="48" r="8" fill="#FBF9F5" />
        <circle cx="47" cy="48" r="4" fill="#1A1714" />
        <circle cx="75" cy="48" r="4" fill="#1A1714" />
      </svg>
      {label && (
        <span className="text-xs font-medium text-[var(--stone)]">{label}</span>
      )}
    </div>
  );
}

export function ChipStage({
  mode = 'hero',
  cheering = false,
  label,
  className = 'w-60 h-60',
}: ChipStageProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <Suspense fallback={<ChipStaticFallback label={label} />}>
        <StageCanvas
          className={className}
          cameraPosition={[0, 0.25, 3.8]}
          fov={38}
          ariaLabel="Chip 3D rock pebble mascot"
          fallback={<ChipStaticFallback label={label} />}
        >
          <ChipMascot mode={mode} cheering={cheering} />
        </StageCanvas>
      </Suspense>
      {label && (
        <span className="px-3 py-1 rounded-full border border-[var(--rule)] bg-[var(--paper-alt)] text-xs font-medium text-[var(--ink)]">
          {label}
        </span>
      )}
    </div>
  );
}
