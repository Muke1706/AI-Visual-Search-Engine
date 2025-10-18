// This file: frontend/context/AuthContext.js
"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from "firebase/auth";
import { auth } from '../lib/firebase';

// 1. Create the Context
const AuthContext = createContext();

// 2. Create the Provider Component
// This component will "wrap" our entire app and manage the user's login state
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This is the magic!
    // Firebase's 'onAuthStateChanged' listener fires whenever
    // the user's login state changes (login, logout).
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    // Cleanup the listener when the component unmounts
    return unsubscribe;
  }, []);

  const value = {
    currentUser
  };

  // We only show the app's content *after* we've checked if a user is logged in
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// 3. Create a "hook" to easily use the context in any component
export const useAuth = () => {
  return useContext(AuthContext);
};