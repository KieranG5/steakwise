"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { Card } from "@/components/ui/card";
import { getSupabaseBrowserClient, hasSupabaseEnv } from "@/lib/supabase/client";
import { CloudSync } from "@/components/auth/CloudSync";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(hasSupabaseEnv());
  const [user, setUser] = useState<User | null>(null);
  const configured = hasSupabaseEnv();

  useEffect(() => {
    if (!configured) return;
    const supabase = getSupabaseBrowserClient();

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
      if (!data.user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    });

    return () => listener.subscription.unsubscribe();
  }, [configured, pathname, router]);

  if (!configured) {
    return (
      <>
        {children}
      </>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg-secondary px-4">
        <Card className="w-full max-w-sm text-center">
          <p className="text-[13px] font-semibold text-text-primary">Checking your session...</p>
        </Card>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg-secondary px-4">
        <Card className="w-full max-w-sm space-y-3 text-center">
          <p className="text-[14px] font-semibold text-text-primary">Sign in to continue</p>
          <Link
            href="/login"
            className="inline-flex min-h-10 items-center justify-center rounded-[10px] bg-streakwise-purple-500 px-4 text-[13px] font-semibold text-white"
          >
            Go to login
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <>
      <CloudSync userId={user.id} />
      {children}
    </>
  );
}
