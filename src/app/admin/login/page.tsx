import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession, isAdminConfigured } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await getSession()) redirect("/admin");
  const configured = await isAdminConfigured();

  return (
    <div className="mx-auto w-full max-w-md px-4 py-16 sm:px-6">
      <h1 className="mb-2 text-2xl font-bold text-primary">Admin Login</h1>
      <p className="mb-8 text-sm text-muted">
        Sign in to view project quotes, free-trial requests and e-book downloads.
      </p>
      {configured ? (
        <LoginForm />
      ) : (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          Admin authentication is not configured. Set{" "}
          <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD_HASH</code> and{" "}
          <code>SESSION_SECRET</code> in <code>.env</code> (see{" "}
          <code>.env.example</code>), then restart the server.
        </div>
      )}
    </div>
  );
}
