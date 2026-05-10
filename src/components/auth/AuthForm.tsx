"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { IconFlame } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getSupabaseBrowserClient, hasSupabaseEnv } from "@/lib/supabase/client";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const configured = hasSupabaseEnv();

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!configured) {
      setMessage("Add Supabase env vars to enable real accounts.");
      return;
    }

    setLoading(true);
    setMessage("");
    const supabase = getSupabaseBrowserClient();

    const result =
      mode === "signup"
        ? await supabase.auth.signUp({
            email,
            password,
            options: { data: { display_name: name || email.split("@")[0] } },
          })
        : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (mode === "signup" && !result.data.session) {
      setMessage("Check your email to confirm your account, then sign in.");
      return;
    }

    router.replace(redirect);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-secondary px-4 py-8">
      <Card className="w-full max-w-[380px] space-y-5 p-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-streakwise-purple-500 text-white">
            <IconFlame className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[17px] font-semibold text-text-primary">Tasks Tracker</p>
            <p className="text-[11px] text-text-tertiary">Your habits, saved to your account</p>
          </div>
        </div>

        <div>
          <h1 className="text-[22px] font-semibold text-text-primary">{mode === "login" ? "Welcome back" : "Create account"}</h1>
          <p className="mt-1 text-[12px] text-text-secondary">
            {configured ? "Sign in to sync this app across sessions." : "Supabase is not configured yet, so the app is running locally."}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-2.5">
          {mode === "signup" && (
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Display name"
              className="w-full rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
            />
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            className="w-full rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            className="w-full rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
          />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
          </Button>
        </form>

        {message && <p className="rounded-[10px] bg-bg-secondary px-3 py-2 text-[12px] text-text-secondary">{message}</p>}

        <div className="text-center text-[12px] text-text-secondary">
          {mode === "login" ? (
            <>
              New here? <Link className="font-semibold text-streakwise-purple-500" href="/signup">Create an account</Link>
            </>
          ) : (
            <>
              Already have an account? <Link className="font-semibold text-streakwise-purple-500" href="/login">Sign in</Link>
            </>
          )}
        </div>

        {!configured && (
          <Link className="block text-center text-[11px] text-text-tertiary" href="/dashboard">
            Continue local prototype
          </Link>
        )}
      </Card>
    </div>
  );
}
