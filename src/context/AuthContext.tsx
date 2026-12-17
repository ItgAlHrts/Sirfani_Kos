import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { authService, type UserRole } from "@/services/authService";
import { isSupabaseConfigured, supabase } from "@/services/supabaseClient";

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
};

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  isDemoMode: boolean;
  signIn: (payload: { email: string; password: string; expectedRole?: UserRole }) => Promise<AuthUser>;
  signUp: (payload: {
    email: string;
    password: string;
    fullName: string;
    phone: string;
  }) => Promise<AuthUser>;
  signOut: () => Promise<void>;
};

const DEMO_STORAGE_KEY = "sirfani_demo_auth";

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: false,
  isDemoMode: !isSupabaseConfigured,
  signIn: async () => {
    throw new Error("AuthProvider not mounted");
  },
  signUp: async () => {
    throw new Error("AuthProvider not mounted");
  },
  signOut: async () => {},
});

function readDemoUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(DEMO_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function writeDemoUser(user: AuthUser | null) {
  try {
    if (user) sessionStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(DEMO_STORAGE_KEY);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

/** Manages authenticated user session and role across Supabase Auth or local demo mode. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() =>
    isSupabaseConfigured ? null : readDemoUser(),
  );
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let active = true;

    const loadSessionUser = async (userId: string, email: string | undefined) => {
      try {
        const profile = await authService.getCurrentProfile(userId);
        if (!active) return;
        if (!profile) {
          setUser(null);
          return;
        }
        setUser({
          id: profile.id,
          email: email ?? "",
          fullName: profile.full_name,
          role: profile.role,
        });
      } catch {
        if (active) setUser(null);
      }
    };

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!active) return;
      if (session?.user) {
        await loadSessionUser(session.user.id, session.user.email);
      } else {
        setUser(null);
      }
      if (active) setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        void loadSessionUser(session.user.id, session.user.email);
      } else {
        setUser(null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn: AuthContextValue["signIn"] = async ({ email, password, expectedRole }) => {
    if (!isSupabaseConfigured) {
      const role: UserRole = expectedRole ?? "tenant";
      const demoUser: AuthUser = {
        id: role === "owner" ? "demo-owner" : "demo-tenant",
        email,
        fullName: role === "owner" ? "Ahmad Sirfani" : "Nadia Putri",
        role,
      };
      writeDemoUser(demoUser);
      setUser(demoUser);
      return demoUser;
    }

    const { user: authUser } = await authService.signIn(email, password);
    if (!authUser) throw new Error("Login gagal. Periksa email dan kata sandi Anda.");
    const profile = await authService.getCurrentProfile(authUser.id);
    if (!profile) throw new Error("Profil pengguna tidak ditemukan.");

    if (expectedRole && profile.role !== expectedRole) {
      await authService.signOut();
      throw new Error(
        expectedRole === "owner"
          ? "Akun ini bukan akun pengelola kos."
          : "Silakan masuk melalui portal pengelola.",
      );
    }

    const nextUser: AuthUser = {
      id: profile.id,
      email: authUser.email ?? email,
      fullName: profile.full_name,
      role: profile.role,
    };
    setUser(nextUser);
    return nextUser;
  };

  const signUp: AuthContextValue["signUp"] = async ({ email, password, fullName, phone }) => {
    if (!isSupabaseConfigured) {
      const demoUser: AuthUser = {
        id: `demo-${crypto.randomUUID().slice(0, 8)}`,
        email,
        fullName,
        role: "tenant",
      };
      writeDemoUser(demoUser);
      setUser(demoUser);
      return demoUser;
    }

    const { user: authUser } = await authService.signUp({ email, password, fullName, phone });
    if (!authUser) throw new Error("Pendaftaran gagal. Silakan coba lagi.");

    const nextUser: AuthUser = {
      id: authUser.id,
      email: authUser.email ?? email,
      fullName,
      role: "tenant",
    };
    setUser(nextUser);
    return nextUser;
  };

  const signOut = async () => {
    if (!isSupabaseConfigured) {
      writeDemoUser(null);
      setUser(null);
      return;
    }
    await authService.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDemoMode: !isSupabaseConfigured,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
