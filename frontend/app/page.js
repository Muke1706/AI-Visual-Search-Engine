// This file: frontend/app/page.js
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword } from "firebase/auth";
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const router = useRouter();
  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      router.push('/search');
    }
  }, [currentUser, router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/search');
    } catch (err) {
      setError(err.message);
    }
  };

  if (currentUser) {
    return null;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-violet-900 text-white">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-lg shadow-xl border-4 border-pink-400">
        <h1 className="text-3xl font-bold text-center mb-6">Log In</h1>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              // --- UPDATED THIS LINE ---
              className="w-full px-3 py-2 text-white bg-slate-700 rounded border border-white"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              // --- UPDATED THIS LINE ---
              className="w-full px-3 py-2 text-white bg-slate-700 rounded border border-white"
            />
          </div>
          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <button
            type="submit"
            className="w-full px-6 py-3 text-white font-bold bg-indigo-500 rounded-full shadow-lg hover:bg-indigo-600"
          >
            Log In
          </button>
        </form>
        <p className="text-center text-sm mt-6">
          Don't have an account?{' '}
          <Link href="/signup" className="font-bold text-pink-400 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}