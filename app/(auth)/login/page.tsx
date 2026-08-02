import type { Metadata } from "next";

import LoginForm from "@/components/login/form";

export const metadata: Metadata = {
  title: "Login | Admin Panel",
  description: "Sign in to your admin panel account",
};

export default function Login() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <LoginForm />
    </main>
  );
}
