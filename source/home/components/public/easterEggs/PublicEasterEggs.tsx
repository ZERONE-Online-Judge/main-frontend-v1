import {
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  PublicEggContext,
  type EggOrigin,
  type EggPoint,
} from './context';
import CodeTyping from './CodeTyping';
import Snake from './Snake';
import Spotlight from './Spotlight';

const pointerQuery =
  '(min-width: 769px) and (hover: hover) and (pointer: fine)';
function subscribePointer(listener: () => void) {
  if (typeof window.matchMedia !== 'function') return () => {};
  const media = window.matchMedia(pointerQuery);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}
function finePointer() {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia(pointerQuery).matches
  );
}

export default function PublicEasterEggs({
  children,
}: {
  children: ReactNode;
}) {
  const desktopPointer = useSyncExternalStore(
    subscribePointer,
    finePointer,
    () => false,
  );
  const [typing, setTyping] = useState<EggOrigin | null>(null);
  const [snake, setSnake] = useState<EggOrigin | null>(null);
  const [spotlight, setSpotlight] = useState<EggPoint | null>(null);
  const starTaps = useRef(0);
  return (
    <PublicEggContext.Provider
      value={{
        snakeActive: snake !== null,
        openSnake: (origin) => {
          setTyping(null);
          setSnake(origin);
        },
        openTyping: (origin) => {
          setSnake(null);
          setTyping(origin);
        },
        tapSpotlight: (point) => {
          if (!desktopPointer || spotlight || document.querySelector('.egg-spotlight')) {
            return;
          }
          starTaps.current += 1;
          if (starTaps.current >= 3) setSpotlight(point);
        },
      }}
    >
      {children}
      {snake && (
        <Snake origin={snake} onClose={() => setSnake(null)} />
      )}
      {typing && (
        <CodeTyping origin={typing} onClose={() => setTyping(null)} />
      )}
      {spotlight && desktopPointer && (
        <Spotlight point={spotlight} />
      )}
    </PublicEggContext.Provider>
  );
}
