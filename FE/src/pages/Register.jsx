import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordField from '../components/auth/PasswordField';
import { useApp } from '../context/AppContext';
import { backendEnabled, authErrorMessage } from '../services/firebaseClient';

export default function Register() {
  const navigate = useNavigate();
  const { register, showToast } = useApp();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const form = Object.fromEntries(new FormData(event.currentTarget));
    form.graduationYear = Number(form.graduationYear);
    if (backendEnabled && (!form.name.trim() || form.graduationYear < 1900 || form.graduationYear > 2100)) {
      setError('Enter your name and a graduation year from 1900 to 2100.');
      return;
    }
    form.email = form.email.trim();
    form.name = form.name.trim();
    setPending(true);
    setError('');
    try {
      await register(form);
      showToast(backendEnabled ? 'Account created.' : 'Welcome to the demo dashboard.', 'success');
      navigate('/dashboard');
    } catch (cause) {
      setError(authErrorMessage(cause));
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      description="Try the study dashboard, save questions, and plan your preparation."
      switchPrompt="Already have an account?"
      switchPath="/login"
      switchLabel="Sign in"
    >
      {!backendEnabled && <p className="account-demo-note">Use sample details. This preview opens the shared demo profile.</p>}
      <form className="account-form" onSubmit={handleSubmit}>
        <div className="account-field">
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" autoComplete="name" placeholder="Alex Rivera" maxLength={100} required />
        </div>
        <div className="account-field">
          <label htmlFor="register-email">Email address</label>
          <input id="register-email" name="email" type="email" autoComplete="username" placeholder="you@example.com" required />
        </div>
        <div className="account-field-row">
          <div className="account-field">
            <label htmlFor="register-college">College or university</label>
            <input id="register-college" name="college" autoComplete="organization" placeholder="Your school" maxLength={150} required />
          </div>
          <div className="account-field">
            <label htmlFor="register-year">Graduation year</label>
            <input id="register-year" name="graduationYear" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder="2028" required />
          </div>
        </div>
        <PasswordField autoComplete="new-password" minLength={8} />
        {error && <p role="alert" className="account-demo-note">{error}</p>}
        <button type="submit" className="btn btn-primary account-submit" disabled={pending}>{pending ? 'Creating account…' : backendEnabled ? 'Create account' : 'Open demo dashboard'} <span aria-hidden="true">→</span></button>
      </form>
    </AuthLayout>
  );
}
