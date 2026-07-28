import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: { default: "Client Portal", template: "%s | Client Portal" },
  robots: { index: false, follow: false },
};

export default async function PortalAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole("CLIENT", "/portal/login/");
  return (
    <AppShell
      home="/portal/"
      badge="Client Portal"
      userName={session.name}
      nav={[
        { href: "/portal/", label: "My applications" },
        { href: "/portal/account/", label: "Account" },
      ]}
    >
      {children}
    </AppShell>
  );
}
