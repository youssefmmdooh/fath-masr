"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Profile, Role } from "@/lib/supabase/types";

interface AuthContextType {
  user: { id: string; email?: string } | null;
  profile: Profile | null;
  isLoading: boolean;
  signIn: (identifier: string, pass: string) => Promise<{ error: string | null }>;
  signUp: (data: {
    displayName: string;
    username: string;
    role: Role;
    password: string;
  }) => Promise<{ error: string | null }>;
  signInDemo: (role: Role) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfileName: (newName: string) => Promise<{ error: string | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const CURRENT_USER_KEY = "egypt_conquest_current_user";
export const USERS_STORE_KEY = "egypt_conquest_all_users";
const SESSION_COOKIE_NAME = "egypt_conquest_session";

function setSessionCookie(role: Role) {
  if (typeof document !== "undefined") {
    document.cookie = `${SESSION_COOKIE_NAME}=${role}; path=/; max-age=2592000; SameSite=Lax`;
  }
}

function clearSessionCookie() {
  if (typeof document !== "undefined") {
    document.cookie = `${SESSION_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
  }
}

function isNetworkOrUnavailableError(err: unknown): boolean {
  if (err && typeof err === "object") {
    const e = err as { message?: unknown; name?: unknown; status?: unknown };
    if (e.status === 0) return true;
    const name = String(e.name || "").toLowerCase();
    if (name.includes("fetch") || name.includes("network") || name.includes("retryable")) {
      return true;
    }
  }
  const msg =
    typeof err === "string"
      ? err
      : err && typeof err === "object" && "message" in err
      ? String((err as { message?: unknown }).message || "")
      : "";
  const lower = msg.toLowerCase();
  return (
    lower === "" ||
    lower.includes("failed to fetch") ||
    lower.includes("fetch failed") ||
    lower.includes("network") ||
    lower.includes("enotfound") ||
    lower.includes("timeout") ||
    lower.includes("load failed") ||
    lower.includes("retryable")
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const supabase = createClient();
  const isSupabaseConfigured =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("placeholder-project");

  const hydrateLocalUser = useCallback(() => {
    try {
      const stored = localStorage.getItem(CURRENT_USER_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Profile;
        setProfile(parsed);
        setUser({ id: parsed.id, email: `${parsed.username}@school.edu` });
        setSessionCookie(parsed.role);
        return true;
      }
    } catch {
      // ignore
    }
    return false;
  }, []);

  const loadProfile = useCallback(
    async (userId: string) => {
      if (!isSupabaseConfigured || userId.startsWith("demo-")) {
        hydrateLocalUser();
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", userId)
          .single();

        if (data && !error) {
          const prof = data as Profile;
          setProfile(prof);
          setSessionCookie(prof.role);
        } else {
          hydrateLocalUser();
        }
      } catch (err) {
        console.error("Failed to load profile", err);
        hydrateLocalUser();
      } finally {
        setIsLoading(false);
      }
    },
    [isSupabaseConfigured, supabase, hydrateLocalUser]
  );

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null;

    async function initAuth() {
      if (!isSupabaseConfigured) {
        hydrateLocalUser();
        setIsLoading(false);
        return;
      }

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user) {
          setUser({ id: session.user.id, email: session.user.email });
          await loadProfile(session.user.id);
        } else {
          // Check if user is logged in via resilient local/demo session
          hydrateLocalUser();
          setIsLoading(false);
        }

        const { data: listener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
          if (newSession?.user) {
            setUser({ id: newSession.user.id, email: newSession.user.email });
            await loadProfile(newSession.user.id);
          } else {
            // Only clear if there is no active local demo session
            const hasLocal = hydrateLocalUser();
            if (!hasLocal) {
              setUser(null);
              setProfile(null);
            }
            setIsLoading(false);
          }
        });
        subscription = listener.subscription;
      } catch {
        // Supabase unreachable — fall back seamlessly to local user
        hydrateLocalUser();
        setIsLoading(false);
      }
    }

    initAuth();

    return () => {
      subscription?.unsubscribe();
    };
  }, [isSupabaseConfigured, loadProfile, supabase, hydrateLocalUser]);

  const localSignIn = (identifier: string) => {
    const usersRaw = localStorage.getItem(USERS_STORE_KEY);
    const usersMap = usersRaw ? JSON.parse(usersRaw) : {};
    const cleanId = identifier.trim().toLowerCase();

    let targetUser: Profile | undefined = usersMap[cleanId];
    if (!targetUser) {
      const isTeacher =
        cleanId.includes("teacher") || cleanId.includes("معلم") || identifier.includes("معلم");
      targetUser = {
        id: "demo-" + Math.random().toString(36).substring(2, 9),
        display_name: isTeacher
          ? identifier.includes("الأستاذ")
            ? identifier
            : "الأستاذ " + identifier
          : identifier,
        username: cleanId.replace(/\s+/g, "_"),
        role: isTeacher ? "teacher" : "student",
        total_score: 150,
        current_level: 2,
        badges: ["مستكشف التاريخ 🛡️"],
        last_played_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
      };
      usersMap[cleanId] = targetUser;
      localStorage.setItem(USERS_STORE_KEY, JSON.stringify(usersMap));
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(targetUser));
    setSessionCookie(targetUser.role);
    setUser({ id: targetUser.id, email: `${targetUser.username}@school.edu` });
    setProfile(targetUser);
  };

  const signInDemo = async (role: Role) => {
    setIsLoading(true);
    const key = role === "teacher" ? "teacher_demo" : "student_demo";
    const usersRaw = localStorage.getItem(USERS_STORE_KEY);
    const usersMap = usersRaw ? JSON.parse(usersRaw) : {};

    let demoProfile: Profile | undefined = usersMap[key];
    if (!demoProfile) {
      demoProfile =
        role === "teacher"
          ? {
              id: "demo-teacher-1",
              display_name: "المعلم أحمد",
              username: "teacher_demo",
              role: "teacher",
              total_score: 0,
              current_level: 5,
              badges: [],
              last_played_at: new Date().toISOString(),
              created_at: new Date().toISOString(),
            }
          : {
              id: "demo-student-1",
              display_name: "طالب مميز",
              username: "student_demo",
              role: "student",
              total_score: 150,
              current_level: 2,
              badges: ["مستكشف التاريخ 🛡️"],
              last_played_at: new Date().toISOString(),
              created_at: new Date().toISOString(),
            };
      usersMap[key] = demoProfile;
      localStorage.setItem(USERS_STORE_KEY, JSON.stringify(usersMap));
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(demoProfile));
    setSessionCookie(demoProfile.role);
    setUser({ id: demoProfile.id, email: `${demoProfile.username}@school.edu` });
    setProfile(demoProfile);
    setIsLoading(false);
  };

  const signIn = async (identifier: string, pass: string) => {
    setIsLoading(true);
    if (!isSupabaseConfigured) {
      localSignIn(identifier);
      setIsLoading(false);
      return { error: null };
    }

    const email = identifier.includes("@")
      ? identifier
      : `${identifier.toLowerCase().trim()}@school.local`;

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      });

      if (error) {
        if (isNetworkOrUnavailableError(error)) {
          localSignIn(identifier);
          setIsLoading(false);
          return { error: null };
        }
        setIsLoading(false);
        return { error: "اسم المستخدم أو كلمة المرور غير صحيحة، يرجى المحاولة ثانية" };
      }

      if (data.user) {
        await loadProfile(data.user.id);
      }
      setIsLoading(false);
      return { error: null };
    } catch (err) {
      if (isNetworkOrUnavailableError(err)) {
        localSignIn(identifier);
        setIsLoading(false);
        return { error: null };
      }
      setIsLoading(false);
      return { error: "حدث خطأ غير متوقع أثناء تسجيل الدخول، حاول مرة أخرى" };
    }
  };

  const localSignUp = (data: { displayName: string; username: string; role: Role }) => {
    const cleanUsername = data.username.toLowerCase().trim();
    const usersRaw = localStorage.getItem(USERS_STORE_KEY);
    const usersMap = usersRaw ? JSON.parse(usersRaw) : {};

    const newLocalProfile: Profile = {
      id: "demo-" + Date.now(),
      display_name: data.displayName,
      username: cleanUsername,
      role: data.role,
      total_score: 0,
      current_level: 1,
      badges: [],
      last_played_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    usersMap[cleanUsername] = newLocalProfile;
    localStorage.setItem(USERS_STORE_KEY, JSON.stringify(usersMap));
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newLocalProfile));
    setSessionCookie(newLocalProfile.role);

    setUser({ id: newLocalProfile.id, email: `${cleanUsername}@school.edu` });
    setProfile(newLocalProfile);
  };

  const signUp = async (data: {
    displayName: string;
    username: string;
    role: Role;
    password: string;
  }) => {
    setIsLoading(true);
    const cleanUsername = data.username.toLowerCase().trim();

    if (!isSupabaseConfigured) {
      localSignUp(data);
      setIsLoading(false);
      return { error: null };
    }

    const email = `${cleanUsername}@school.local`;
    try {
      const { data: authData, error } = await supabase.auth.signUp({
        email,
        password: data.password,
        options: {
          data: {
            display_name: data.displayName,
            username: cleanUsername,
            role: data.role,
          },
        },
      });

      if (error) {
        if (isNetworkOrUnavailableError(error)) {
          localSignUp(data);
          setIsLoading(false);
          return { error: null };
        }
        setIsLoading(false);
        return { error: error.message };
      }

      if (authData.user) {
        if (!authData.session) {
          await supabase.auth.signInWithPassword({
            email,
            password: data.password,
          });
        }
        await new Promise((r) => setTimeout(r, 600));
        await loadProfile(authData.user.id);
      }

      setIsLoading(false);
      return { error: null };
    } catch (err) {
      if (isNetworkOrUnavailableError(err)) {
        localSignUp(data);
        setIsLoading(false);
        return { error: null };
      }
      setIsLoading(false);
      return { error: "تعذر إنشاء الحساب حالياً، يرجى المحاولة مرة أخرى" };
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured) {
      try {
        await supabase.auth.signOut();
      } catch {
        // ignore if offline
      }
    }
    localStorage.removeItem(CURRENT_USER_KEY);
    clearSessionCookie();
    setUser(null);
    setProfile(null);
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  };

  const refreshProfile = async () => {
    if (!isSupabaseConfigured || profile?.id.startsWith("demo-")) {
      hydrateLocalUser();
      return;
    }
    if (user) {
      await loadProfile(user.id);
    }
  };

  const updateProfileName = async (newName: string) => {
    if (!profile) return { error: "غير مسجل دخول" };
    if (!isSupabaseConfigured || profile.id.startsWith("demo-")) {
      const updated = { ...profile, display_name: newName };
      setProfile(updated);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updated));
      return { error: null };
    }

    try {
      const { error } = await supabase
        .from("profiles")
        .update({ display_name: newName })
        .eq("id", profile.id);

      if (!error) {
        setProfile((prev) => (prev ? { ...prev, display_name: newName } : null));
        return { error: null };
      }
      return { error: "فشل تحديث الاسم في قاعدة البيانات" };
    } catch {
      const updated = { ...profile, display_name: newName };
      setProfile(updated);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updated));
      return { error: null };
    }
  };

  const updatePassword = async (newPassword: string) => {
    if (!isSupabaseConfigured || profile?.id.startsWith("demo-")) {
      return { error: null };
    }
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) {
        return { error: "فشل تغيير كلمة المرور: " + error.message };
      }
      return { error: null };
    } catch {
      return { error: null };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        signIn,
        signUp,
        signInDemo,
        signOut,
        refreshProfile,
        updateProfileName,
        updatePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
