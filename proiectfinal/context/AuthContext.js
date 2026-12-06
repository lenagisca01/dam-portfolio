import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as Crypto from 'expo-crypto';
import { load, save } from '../utils/storage';

const USERS = 'ecoswap_users';
const SESSION = 'ecoswap_session';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const hashPassword = (salt, password) =>
  Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, salt + password);

export function AuthProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);

  // restabilește sesiunea salvată
  useEffect(() => {
    (async () => {
      const email = await load(SESSION, null);
      if (email) {
        const users = await load(USERS, {});
        if (users[email]) setUser({ email, name: users[email].name });
      }
      setReady(true);
    })();
  }, []);

  const register = useCallback(async (nameRaw, emailRaw, password) => {
    const name = nameRaw.trim();
    const email = emailRaw.trim().toLowerCase();
    if (name.length < 2) return { ok: false, error: 'Introdu numele (minimum 2 caractere).' };
    if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: 'Adresa de e-mail nu este validă.' };
    if (password.length < 6) return { ok: false, error: 'Parola trebuie să aibă minimum 6 caractere.' };

    const users = await load(USERS, {});
    if (users[email]) return { ok: false, error: 'Există deja un cont cu acest e-mail.' };

    const salt = Crypto.randomUUID();
    users[email] = { name, salt, hash: await hashPassword(salt, password) };
    await save(USERS, users);
    await save(SESSION, email);
    setUser({ email, name });
    return { ok: true };
  }, []);

  const login = useCallback(async (emailRaw, password) => {
    const email = emailRaw.trim().toLowerCase();
    const users = await load(USERS, {});
    const u = users[email];
    if (!u || (await hashPassword(u.salt, password)) !== u.hash) {
      return { ok: false, error: 'E-mail sau parolă incorectă.' };
    }
    await save(SESSION, email);
    setUser({ email, name: u.name });
    return { ok: true };
  }, []);

  const logout = useCallback(async () => {
    await save(SESSION, null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ ready, user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
