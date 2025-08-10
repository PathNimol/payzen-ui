"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { AuthController } from "@/lib/api";
import { AppUserResponse, AuthRequest, UserRole } from "@/lib/types";
import { useRouter } from "next/navigation";
import { toast } from "sonner"; // ✅ From sonner@2.x

interface AuthContextType {
  user: AppUserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (credentials: AuthRequest) => Promise<boolean>;
  logout: () => void;
  setUser: (user: AppUserResponse | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<AppUserResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("payzen_auth_token");
      const storedUser = localStorage.getItem("payzen_current_user");
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUserState(JSON.parse(storedUser));
      }
    }
    setLoading(false);
  }, []);

  const setUser = useCallback((userData: AppUserResponse | null) => {
    setUserState(userData);
    if (typeof window !== "undefined") {
      if (userData) {
        localStorage.setItem("payzen_current_user", JSON.stringify(userData));
      } else {
        localStorage.removeItem("payzen_current_user");
      }
    }
  }, []);

  const login = useCallback(
    async (credentials: AuthRequest): Promise<boolean> => {
      try {
        const response = await AuthController.login(credentials);
        if (response.success) {
          setToken(response.data.token);
          setUser(response.data.user);
          if (typeof window !== "undefined") {
            localStorage.setItem("payzen_auth_token", response.data.token);
          }

          // ✅ Fixed: Use valid sonner@2.x syntax
          toast("Login Successful", {
            description: response.message,
            className: "bg-green-600 text-white border-green-700",
          });
          return true;
        } else {
          toast("Login Failed", {
            description: response.message,
            className: "bg-red-600 text-white border-red-700",
          });
          return false;
        }
      } catch (error: any) {
        toast("Error", {
          description: error.message || "An unexpected error occurred.",
          className: "bg-red-600 text-white border-red-700",
        });
        return false;
      }
    },
    [setUser]
  );

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("payzen_auth_token");
    }

    // ✅ Fixed: Use correct syntax
    toast("Logged Out", {
      description: "You have been successfully logged out.",
      className: "bg-blue-600 text-white border-blue-700",
    });

    router.push("/login");
  }, [setUser, router]);

  const isAuthenticated = !!user && !!token;
  const isAdmin = user?.role === UserRole.ADMIN;

  const value = React.useMemo(
    () => ({
      user,
      token,
      isAuthenticated,
      isAdmin,
      login,
      logout,
      setUser,
    }),
    [user, token, isAuthenticated, isAdmin, login, logout, setUser]
  );

  if (loading) {
    return null; // Or a loading spinner
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
