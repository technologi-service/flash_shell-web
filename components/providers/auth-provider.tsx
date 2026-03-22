"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import type { User } from "@/lib/types";

interface AuthContextValue {
  user: User | null;
  isPending: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isPending: true,
  logout: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const logout = useCallback(async () => {
    await signOut();
    router.push("/login");
  }, [router]);

  const value = useMemo(
    () => ({
      user: (session?.user as unknown as User) ?? null,
      isPending,
      logout,
    }),
    [session, isPending, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
