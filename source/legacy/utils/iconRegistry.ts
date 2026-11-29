import alertIcon from '@/assets/icons/alert.svg';
import arrowRightIcon from '@/assets/icons/arrow-right.svg';
import checkIcon from '@/assets/icons/check.svg';
import clipboardIcon from '@/assets/icons/clipboard.svg';
import closeIcon from '@/assets/icons/close.svg';
import githubIcon from '@/assets/icons/github.svg';
import megaphoneIcon from '@/assets/icons/megaphone.svg';
import timerIcon from '@/assets/icons/timer.svg';
import trophyIcon from '@/assets/icons/trophy.svg';

export const icons = {
  alert: alertIcon,
  arrow: arrowRightIcon,
  arrowRight: arrowRightIcon,
  check: checkIcon,
  clipboard: clipboardIcon,
  close: closeIcon,
  github: githubIcon,
  megaphone: megaphoneIcon,
  timer: timerIcon,
  trophy: trophyIcon,
} as const satisfies Record<string, string>;

export type IconName = keyof typeof icons;

export function getIconMarkup(name: IconName) {
  return icons[name];
}
