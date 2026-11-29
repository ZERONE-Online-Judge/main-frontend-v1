import { createContext, useContext } from 'react';

export type EggOrigin = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>;
export type EggPoint = { x: number; y: number };
export type PublicEggActions = {
  snakeActive: boolean;
  openSnake: (origin: EggOrigin) => void;
  openTyping: (origin: EggOrigin) => void;
  tapSpotlight: (point: EggPoint) => void;
};
export const PublicEggContext = createContext<PublicEggActions>({
  snakeActive: false,
  openSnake: () => {},
  openTyping: () => {},
  tapSpotlight: () => {},
});
export function usePublicEasterEggs() {
  return useContext(PublicEggContext);
}
