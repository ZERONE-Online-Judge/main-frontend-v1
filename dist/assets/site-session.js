import './zoj-shared/v15/zoj-header-account.js?v=091dbadfa90b';
import './zoj-shared/v15/zoj-admin-shortcut.js';

const control = document.querySelector('zoj-header-account');
const inbox = document.querySelector('zoj-inbox');
const adminShortcut = document.querySelector('zoj-admin-shortcut');
const ssoOrigin = control && new URL(control.getAttribute('href'), location.origin).origin;
let pending = false;
let sessionRevision = 0;

function setAdminAccess(allowed) {
  if (control.getAttribute('state') !== 'signed-in') inbox?.removeAttribute('account-email');
  if (adminShortcut) adminShortcut.allowed = allowed;
  control.toggleAttribute('service-master', allowed);
}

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
  const revision = sessionRevision;
  try {
    const response = await fetch('/api/main/v1/session', {
      cache: 'no-store', credentials: 'same-origin',
    });
    if (!response.ok) throw new Error('Session status unavailable');
    const { data } = await response.json();
    if (typeof data?.signed_in !== 'boolean') throw new Error('Invalid session status');
    if (revision !== sessionRevision) return;
    const ended = !data.signed_in && control.getAttribute('state') === 'signed-in';
    control.setAttribute('state', data.signed_in ? 'signed-in' : 'signed-out');
    if (ended) window.dispatchEvent(new Event('zoj:session-lost'));
    control.profile = data.account;
    inbox?.setAttribute('account-email', data.signed_in ? data.account?.email || '' : '');
    setAdminAccess(data.signed_in && data.can_access_admin === true);
  } catch {
    // The central account page can check the session if the status API fails.
    if (revision === sessionRevision) {
      control.setAttribute('state', 'unknown');
      setAdminAccess(false);
    }
  } finally {
    pending = false;
    updateTarget();
  }
}

if (control) {
  updateTarget();
  control.setAttribute('logout-url', new URL('/api/header-session/logout', ssoOrigin).href);
  control.addEventListener('click', updateTarget);
  control.addEventListener('focusin', updateTarget);
  control.addEventListener('zoj-account-logged-out', () => {
    sessionRevision += 1;
    control.setAttribute('state', 'signed-out');
    setAdminAccess(false);
    updateTarget();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) void refreshSession();
  });
  window.addEventListener('zoj:handle-enrolled', refreshSession);
  window.addEventListener('zoj:handle-session-ended', refreshSession);
  document.addEventListener('visibilitychange', refreshSession);
  void refreshSession();
}
