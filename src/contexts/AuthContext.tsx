import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface UserProfile {
  username: string;
  displayName: string;
  initials: string;
  email: string;
  createdAt: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => { success: boolean; error?: string };
  signup: (username: string, password: string, displayName: string, email: string) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: Partial<Pick<UserProfile, 'displayName' | 'email'>>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEYS = {
  USER: 'verve_user',
  ACCOUNTS: 'verve_accounts',
};

// Simple hash for local-only password storage
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36);
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

interface StoredAccount {
  username: string;
  passwordHash: string;
  displayName: string;
  email: string;
  createdAt: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  const getAccounts = (): StoredAccount[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const saveAccounts = (accounts: StoredAccount[]) => {
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
  };

  const login = (username: string, password: string) => {
    const accounts = getAccounts();
    const account = accounts.find(a => a.username.toLowerCase() === username.toLowerCase());

    if (!account) {
      return { success: false, error: 'Account not found. Please sign up first.' };
    }

    if (account.passwordHash !== simpleHash(password)) {
      return { success: false, error: 'Incorrect password. Please try again.' };
    }

    const profile: UserProfile = {
      username: account.username,
      displayName: account.displayName,
      initials: getInitials(account.displayName),
      email: account.email,
      createdAt: account.createdAt,
    };

    setUser(profile);
    return { success: true };
  };

  const signup = (username: string, password: string, displayName: string, email: string) => {
    if (username.length < 3) {
      return { success: false, error: 'Username must be at least 3 characters.' };
    }
    if (password.length < 4) {
      return { success: false, error: 'Password must be at least 4 characters.' };
    }
    if (!displayName.trim()) {
      return { success: false, error: 'Display name is required.' };
    }

    const accounts = getAccounts();
    const exists = accounts.find(a => a.username.toLowerCase() === username.toLowerCase());

    if (exists) {
      return { success: false, error: 'Username already taken. Please choose another.' };
    }

    const newAccount: StoredAccount = {
      username,
      passwordHash: simpleHash(password),
      displayName: displayName.trim(),
      email: email.trim(),
      createdAt: new Date().toISOString(),
    };

    accounts.push(newAccount);
    saveAccounts(accounts);

    const profile: UserProfile = {
      username: newAccount.username,
      displayName: newAccount.displayName,
      initials: getInitials(newAccount.displayName),
      email: newAccount.email,
      createdAt: newAccount.createdAt,
    };

    setUser(profile);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<Pick<UserProfile, 'displayName' | 'email'>>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates };
    if (updates.displayName) {
      updatedUser.initials = getInitials(updates.displayName);
    }
    setUser(updatedUser);

    // Also update the stored account
    const accounts = getAccounts();
    const idx = accounts.findIndex(a => a.username === user.username);
    if (idx >= 0) {
      if (updates.displayName) accounts[idx].displayName = updates.displayName;
      if (updates.email) accounts[idx].email = updates.email;
      saveAccounts(accounts);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
