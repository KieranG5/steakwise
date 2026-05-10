"use client";

import { useEffect, useRef, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { useStreakwiseStore, type StreakwiseSnapshot } from "@/lib/store/useStreakwiseStore";

export function CloudSync({ userId }: { userId: string }) {
  const [ready, setReady] = useState(false);
  const hydratedRef = useRef(false);
  const getSnapshot = useStreakwiseStore((state) => state.getSnapshot);
  const loadSnapshot = useStreakwiseStore((state) => state.loadSnapshot);

  useEffect(() => {
    let cancelled = false;
    const supabase = getSupabaseBrowserClient();

    async function loadCloudState() {
      const { data, error } = await supabase.from("app_state").select("data").eq("user_id", userId).maybeSingle();
      if (cancelled) return;
      if (!error && data?.data && Object.keys(data.data as object).length > 0) {
        loadSnapshot(data.data as StreakwiseSnapshot);
      } else {
        await supabase.from("app_state").upsert({ user_id: userId, data: getSnapshot() });
      }
      hydratedRef.current = true;
      setReady(true);
    }

    loadCloudState();
    return () => {
      cancelled = true;
    };
  }, [getSnapshot, loadSnapshot, userId]);

  useEffect(() => {
    if (!ready) return;
    const supabase = getSupabaseBrowserClient();
    let timer: ReturnType<typeof setTimeout> | null = null;

    const unsubscribe = useStreakwiseStore.subscribe((state) => {
      if (!hydratedRef.current) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        supabase.from("app_state").upsert({ user_id: userId, data: state.getSnapshot() }).then();
      }, 500);
    });

    return () => {
      if (timer) clearTimeout(timer);
      unsubscribe();
    };
  }, [ready, userId]);

  return null;
}
