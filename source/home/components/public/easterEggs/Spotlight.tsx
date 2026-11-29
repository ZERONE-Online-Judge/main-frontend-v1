import { useEffect, useRef, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { EggPoint } from './context';
import { trackSpotlight } from '@/spotlight';

export default function Spotlight({ point }: { point: EggPoint }) {
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => veil.current ? trackSpotlight(veil.current, point) : undefined, [point]);
  return createPortal(
    <div
      ref={veil}
      className="egg-spotlight"
      aria-hidden="true"
      style={
        {
          '--spot-x': `${point.x}px`,
          '--spot-y': `${point.y}px`,
        } as CSSProperties
      }
    />,
    document.body,
  );
}
