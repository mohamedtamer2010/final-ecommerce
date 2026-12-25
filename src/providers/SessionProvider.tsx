"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { TOKEN_KEY } from "../lib/http";
import { drop, load, save } from "../lib/storage";

const USER_KEY = "fc_user";
const SessionContext = createContext<any>(null);

const safeDecode = (token) => {
  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};

const startingToken = () => {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(TOKEN_KEY);
  const payload = stored && safeDecode(stored);
  const expired = !payload || (payload.exp && payload.exp * 1000 < Date.now());
  if (expired) {
    drop(TOKEN_KEY);
    return null;
  }
  return stored;
};

export function SessionProvider({ children }: any) {
  const [token, setToken] = useState(startingToken);
  const [user, setUser] = useState(() => load(USER_KEY, null));

  const session = useMemo(() => {
    const payload = token ? safeDecode(token) : null;

    const signIn = (nextToken, nextUser) => {
      localStorage.setItem(TOKEN_KEY, nextToken);
      setToken(nextToken);
      if (!nextUser) return;
      save(USER_KEY, nextUser);
      setUser(nextUser);
    };

    const patchUser = (changes) => {
      setUser((old) => {
        const merged = { ...old, ...changes };
        save(USER_KEY, merged);
        return merged;
      });
    };

    const signOut = () => {
      drop(TOKEN_KEY, USER_KEY);
      setToken(null);
      setUser(null);
    };

    return {
      token,
      user,
      userId: (payload as any)?.id,
      displayName: user?.name ?? (payload as any)?.name ?? "",
      isAuthed: !!token,
      signIn,
      signOut,
      patchUser,
    };
  }, [token, user]);

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export const useSession = () => useContext(SessionContext);
