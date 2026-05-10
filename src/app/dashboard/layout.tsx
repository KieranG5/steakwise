import { MobileShell } from "@/components/layout/MobileShell";
import { AuthGate } from "@/components/auth/AuthGate";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      <MobileShell>{children}</MobileShell>
    </AuthGate>
  );
}
