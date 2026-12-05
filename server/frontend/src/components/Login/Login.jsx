import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../../api.js';

export default function Login({ onSession }) {
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  async function signIn(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError('');
    try {
      const session = await api('login', { data });
      onSession(session.userName);
      navigate('/dealers');
    } catch (error) {
      setError(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="form-page">
      <h1>Log in</h1>
      {location.state?.registered && <p role="status">Account created. Log in to continue.</p>}
      <form className="panel form" onSubmit={signIn}>
        <label htmlFor="login-name">Username
          <input id="login-name" name="userName" autoComplete="username" autoCapitalize="none" spellCheck={false} required />
        </label>
        <label htmlFor="login-password">Password
          <input id="login-password" name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="button" disabled={pending}>Log in</button>
      </form>
      <p>New here? <Link to="/register">Sign up</Link></p>
    </section>
  );
}
