import React, { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { api } from './api.js';
import Header from './components/Header/Header.jsx';
import Login from './components/Login/Login.jsx';
import Register from './components/Register/Register.jsx';
import Dealers from './components/Dealers/Dealers.jsx';
import Dealer from './components/Dealers/Dealer.jsx';
import PostReview from './components/Dealers/PostReview.jsx';

export default function App() {
  const [username, setUsername] = useState(undefined);
  useEffect(() => {
    const controller = new AbortController();
    api('session', { signal: controller.signal })
      .then((result) => setUsername(result.userName))
      .catch(() => { if (!controller.signal.aborted) setUsername(null); });
    return () => controller.abort();
  }, []);
  return (
    <>
      <Header username={username} onSession={setUsername} />
      <main className="shell main">
        <Routes>
          <Route path="/" element={<Dealers username={username} />} />
          <Route path="/dealers" element={<Dealers username={username} />} />
          <Route path="/dealer/:id" element={<Dealer username={username} />} />
          <Route path="/dealer/:id/review" element={<PostReview username={username} />} />
          <Route path="/login" element={<Login onSession={setUsername} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </main>
    </>
  );
}
