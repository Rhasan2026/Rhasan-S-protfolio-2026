import type { Metadata } from "next";
import RhasanAuthPage from "@/components/auth/RhasanAuthPage";

export const metadata: Metadata = {
  title: "Sign In & Create Account — RhasanStudio",
  description:
    "Sign in to your RhasanStudio dashboard or create a new account. Sign in with Google, GitHub, Apple, or a magic link. Email + password with optional passkey show toggle.",
  alternates: { canonical: "/auth" },
  openGraph: {
    title: "RhasanStudio — Sign In & Create Account",
    description:
      "Sign in or create your RhasanStudio workspace. Google, GitHub, Apple and magic-link authentication.",
    url: "/auth",
  },
};

export default function AuthRoute() {
  return <RhasanAuthPage />;
}