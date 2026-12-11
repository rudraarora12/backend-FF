import { useId, useState } from 'react';

export default function PasswordField({ autoComplete, minLength }) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div className="account-field">
      <label htmlFor={id}>Password</label>
      <div className="account-password">
        <input
          id={id}
          name="password"
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          minLength={minLength}
          aria-describedby={minLength ? id + '-hint' : undefined}
          required
        />
        <button type="button" onClick={() => setVisible(value => !value)} aria-controls={id}>
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {minLength && <small id={id + '-hint'}>Use at least {minLength} characters.</small>}
    </div>
  );
}
