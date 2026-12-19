import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useCallback, type ReactNode } from "react";

import { getIdentity, signIn, signOut, signUp } from "./api";
import type { AuthIdentity, RegistrationInput } from "./types";

interface AuthContextValue {
  identity: AuthIdentity | null;
  isLoading: boolean;
  login(email: string, password: string): Promise<void>;
  register(input: RegistrationInput): Promise<void>;
  refreshIdentity(): Promise<void>;
  logout(): Promise<void>;
}

const identityKey = ["auth", "identity"] as const;
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const identityQuery = useQuery({ queryKey: identityKey, queryFn: getIdentity, retry: false, staleTime: Infinity });

  const clearSession = useCallback(() => {
    queryClient.setQueryData(identityKey, null);
    queryClient.removeQueries({ queryKey: ["orders"] });
    queryClient.removeQueries({ queryKey: ["account"] });
  }, [queryClient]);
  useEffect(() => {
    window.addEventListener("travel:session-expired", clearSession);
    return () => window.removeEventListener("travel:session-expired", clearSession);
  }, [clearSession]);

  const refreshIdentity = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: identityKey, refetchType: "none" });
    await queryClient.fetchQuery({ queryKey: identityKey, queryFn: getIdentity });
  }, [queryClient]);

  return (
    <AuthContext.Provider value={{
      identity: identityQuery.data ?? null,
      isLoading: identityQuery.isLoading,
      refreshIdentity,
      login: async (email, password) => { await signIn(email, password); await refreshIdentity(); },
      register: async (input) => { await signUp(input); await refreshIdentity(); },
      logout: async () => { await signOut(); clearSession(); },
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
