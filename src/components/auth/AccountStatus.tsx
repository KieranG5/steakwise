"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { IconCloud, IconCloudOff, IconLogout } from "@tabler/icons-react";
import { getSupabaseBrowserClient, hasSupabaseEnv } from "@/lib/supabase/client";

export function AccountStatus() {
  const [user, setUser] = useState<User | null>(null);
  const configured = hasSupabaseEnv();

  useEffect(() => {
    if (!configured) return;
    const supabase = getSupabaseBrowserClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, [configured]);

  if (!configured) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-streakwise-gold-50 px-2 py-1 text-[10px] font-semibold text-streakwise-gold-900">
        <IconCloudOff className="h-3 w-3" />
        Local
      </span>
    );
  }

  if (!user) {
    return (
      <Link href="/login" className="inline-flex items-center gap-1 rounded-full bg-streakwise-purple-50 px-2 py-1 text-[10px] font-semibold text-streakwise-purple-700">
        <IconCloud className="h-3 w-3" />
        Sign in
      </Link>
    );
  }

  return (
    <button
      onClick={async () => {
        await getSupabaseBrowserClient().auth.signOut();
      }}
      className="inline-flex items-center gap-1 rounded-full bg-streakwise-green-50 px-2 py-1 text-[10px] font-semibold text-streakwise-green-700"
      title={user.email ?? "Signed in"}
    >
      <IconLogout className="h-3 w-3" />
      Synced
    </button>
  );
}
