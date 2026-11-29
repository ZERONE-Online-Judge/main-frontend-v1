import './zoj-shared/v5/zoj-header-account.js';

const control = document.querySelector('zoj-header-account');
const ssoOrigin = control && new URL(control.getAttribute('href'), location.origin).origin;
let pending = false;

function updateTarget() {
  const page = control.getAttribute('state') === 'signed-out' ? 'login' : 'account';
  const target = new URL(`/${page}`, ssoOrigin);
  target.searchParams.set('client', 'home');
  target.searchParams.set('next', location.pathname + location.search + location.hash);
  control.setAttribute('href', target.href);
}

async function refreshSession() {
  if (pending || document.hidden) return;
  pending = true;
  try {
    const response = await fetch('/api/main/v1/session', {
      cache: 'no-store', credentials: 'same-origin',
    });
    if (!response.ok) throw new Error('Session status unavailable');
    const { data } = await response.json();
    if (typeof data?.signed_in !== 'boolean') throw new Error('Invalid session status');
    control.setAttribute('state', data.signed_in ? 'signed-in' : 'signed-out');
  } catch {
    // The central account page can check the session if the status API fails.
    control.setAttribute('state', 'unknown');
  } finally {
    pending = false;
    updateTarget();
  }
}

if (control) {
  updateTarget();
  control.addEventListener('click', updateTarget);
  control.addEventListener('focusin', updateTarget);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) void refreshSession();
  });
  document.addEventListener('visibilitychange', refreshSession);
  void refreshSession();
}
