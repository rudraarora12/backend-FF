import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordField from '../components/auth/PasswordField';
import { useApp } from '../context/AppContext';
import { backendEnabled, authErrorMessage } from '../services/firebaseClient';

export default function Login() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login, loginWithGoogle, showToast } = useApp();
  const [pending, setPending] = useState(null);
  const [error, setError] = useState('');

  async function openDashboard(method, signIn) {
    if (pending) return;
    setPending(method);
    setError('');
    try {
      await signIn();
      showToast(backendEnabled ? 'Signed in.' : 'Demo dashboard opened.', 'success');
      const target = state?.returnTo;
      navigate(typeof target === 'string' && /^\/(?![/\\])/.test(target) ? target : '/dashboard', { replace: true });
    } catch (cause) {
      if (cause.code !== 'auth/popup-closed-by-user') setError(authErrorMessage(cause));
    } finally {
      setPending(null);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void openDashboard('email', () => login(form.get('email').trim(), form.get('password')));
  }

  return (
    <AuthLayout
      title="Sign in"
      description="Open your dashboard and pick up where you left off."
      switchPrompt="New here?"
      switchPath="/register"
      switchLabel="Create an account"
    >
      {!backendEnabled && <p className="account-demo-note">This preview uses a shared demo profile. Use sample details or skip the form.</p>}
      {backendEnabled && (
        <div className="account-provider">
          <button type="button" className="btn btn-outline account-submit" disabled={Boolean(pending)} onClick={() => void openDashboard('google', loginWithGoogle)}>
            {pending === 'google' ? 'Waiting for Google…' : 'Continue with Google'}
          </button>
          <div className="account-provider-divider">or sign in with email</div>
        </div>
      )}
      {error && <p role="alert" className="account-demo-note">{error}</p>}
      <form className="account-form" onSubmit={handleSubmit}>
        <div className="account-field">
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" name="email" type="email" autoComplete="username" placeholder="you@example.com" required />
        </div>
        <PasswordField autoComplete="current-password" />
        <button type="submit" className="btn btn-primary account-submit" disabled={Boolean(pending)}>{pending === 'email' ? 'Signing in…' : 'Sign in'} <span aria-hidden="true">→</span></button>
        {!backendEnabled && <button type="button" className="btn btn-outline account-submit" disabled={Boolean(pending)} onClick={() => void openDashboard('demo', login)}>Continue with demo</button>}
      </form>
    </AuthLayout>
  );
}
