import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const isSupabaseConfigured =
    Boolean(supabaseUrl) &&
    Boolean(supabaseKey) &&
    !supabaseUrl?.includes("placeholder-project");

  const pathname = request.nextUrl.pathname;

  // Protected paths that require authentication (Leaderboard, Infographic, Courseware are PUBLIC!)
  const isProtectedPath =
    pathname.startsWith("/play") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/teacher");

  // Auth pages (login / register)
  const isAuthPath = pathname.startsWith("/login") || pathname.startsWith("/register");

  // Check fallback local/demo session cookie (used when Supabase is paused/offline or in quick demo mode)
  const fallbackRole = request.cookies.get("egypt_conquest_session")?.value;
  const hasFallbackSession = fallbackRole === "student" || fallbackRole === "teacher";

  if (!isSupabaseConfigured) {
    if (!hasFallbackSession && isProtectedPath) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
    if (hasFallbackSession && pathname.startsWith("/teacher") && fallbackRole !== "teacher") {
      const url = request.nextUrl.clone();
      url.pathname = "/play";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  let user: { id: string } | null = null;
  let supabase: ReturnType<typeof createServerClient> | null = null;

  try {
    supabase = createServerClient(supabaseUrl!, supabaseKey!, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    });

    const { data, error } = await supabase.auth.getUser();
    if (!error && data?.user) {
      user = data.user;
    }
  } catch {
    // Supabase may be temporarily paused or unreachable — rely gracefully on fallback cookie
    user = null;
  }

  const isAuthenticated = Boolean(user) || hasFallbackSession;

  if (!isAuthenticated && isProtectedPath) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthenticated && isAuthPath) {
    const url = request.nextUrl.clone();
    url.pathname = fallbackRole === "teacher" ? "/teacher" : "/play";
    return NextResponse.redirect(url);
  }

  // Check teacher role if accessing /teacher
  if (isAuthenticated && pathname.startsWith("/teacher")) {
    let isTeacher = fallbackRole === "teacher";

    if (user && supabase) {
      try {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        if (profile?.role === "teacher") {
          isTeacher = true;
        }
      } catch {
        // fallback to cookie check
      }
    }

    if (!isTeacher) {
      const url = request.nextUrl.clone();
      url.pathname = "/play";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
