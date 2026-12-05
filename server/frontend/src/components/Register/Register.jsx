import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api.js';

const fields = [
  ['userName', 'Username', 'text', 'username'],
  ['firstName', 'First Name', 'text', 'given-name'],
  ['lastName', 'Last Name', 'text', 'family-name'],
  ['email', 'Email', 'email', 'email'],
  ['password', 'Password', 'password', 'new-password'],
];

export default function Register() {
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();

  async function register(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError('');
    try {
      await api('register', { data });
      navigate('/login', { state: { registered: true } });
    } catch (error) {
      setError(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="form-page">
      <h1>Sign up</h1>
      <form className="panel form" onSubmit={register}>
        {fields.map(([name, label, type, autocomplete]) => (
          <label key={name} htmlFor={name}>{label}
            <input id={name} name={name} type={type} autoComplete={autocomplete}
              spellCheck={name === 'userName' || name === 'email' ? false : undefined}
              autoCapitalize={name === 'userName' ? 'none' : undefined} required />
          </label>
        ))}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="button" type="submit" disabled={pending}>Register</button>
      </form>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </section>
  );
}
