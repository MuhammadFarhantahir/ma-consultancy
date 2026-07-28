import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole("ADMIN", "/admin/login/");
  return (
    <AppShell
      home="/admin/"
      badge="Admin"
      userName={session.name}
      nav={[
        { href: "/admin/", label: "Dashboard" },
        { href: "/admin/clients/", label: "Clients" },
        { href: "/admin/applications/", label: "Applications" },
        { href: "/admin/catalog/", label: "Catalog" },
        { href: "/admin/catalog/visas/", label: "All visas" },
      ]}
    >
      {children}
    </AppShell>
  );
}
