const navigationKey = 'zoj-spotlight-navigation';

export function trackSpotlight(veil, point) {
  let frame = 0;
  let next = point;

  const position = () => {
    veil.style.setProperty('--spot-x', `${next.x}px`);
    veil.style.setProperty('--spot-y', `${next.y}px`);
    frame = 0;
  };

  const move = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    next = { x: event.clientX, y: event.clientY };
    if (!frame) frame = window.requestAnimationFrame(position);
  };

  // The previous portal kept the effect alive during same-site navigation.
  // Transfer it once to the destination document, so a refresh still clears it.
  const navigate = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey ||
        event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.composedPath().find((element) => element instanceof HTMLAnchorElement);
    if (!link?.href || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const target = new URL(link.href);
    if (target.origin !== location.origin ||
        (target.pathname === location.pathname && target.search === location.search)) return;
    try {
      sessionStorage.setItem(navigationKey, JSON.stringify({ target: target.href, point: next }));
    } catch {
      // The home effect also works with browser storage disabled.
    }
  };

  position();
  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('click', navigate);
  return () => {
    window.removeEventListener('pointermove', move);
    document.removeEventListener('click', navigate);
    window.cancelAnimationFrame(frame);
  };
}

export function restoreSpotlight() {
  let handoff;
  try {
    handoff = JSON.parse(sessionStorage.getItem(navigationKey));
    sessionStorage.removeItem(navigationKey);
  } catch {
    return;
  }

  if (handoff?.target !== location.href || !Number.isFinite(handoff.point?.x) ||
      !Number.isFinite(handoff.point?.y) ||
      !window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)').matches) return;

  const veil = document.createElement('div');
  veil.className = 'egg-spotlight';
  veil.setAttribute('aria-hidden', 'true');
  document.body.append(veil);
  trackSpotlight(veil, handoff.point);
}
