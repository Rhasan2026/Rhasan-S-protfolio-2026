"use client";

import React, { useState } from "react";

type AuthMode = "signin" | "signup";
type AuthTheme = "dark" | "light";

/**
 * RhasanAuthLogo
 * Renders the exact 3D Isometric RH Cube brand mark.
 */
function RhasanAuthLogo({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="RhasanStudio 3D Isometric RH Cube Logo"
    >
      <defs>
        <linearGradient id="authRhGrad" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="authRhGlass" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#6366F1" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      {/* Top Isometric Bridge */}
      <path
        d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z"
        fill="url(#authRhGlass)"
        stroke="url(#authRhGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Left R Face */}
      <path
        d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z"
        fill="url(#authRhGlass)"
        stroke="url(#authRhGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z"
        fill="#0F172A"
        stroke="url(#authRhGrad)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Right H Face */}
      <path
        d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z"
        fill="url(#authRhGlass)"
        stroke="url(#authRhGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Glowing Circuit Nodes */}
      <circle cx="50" cy="31" r="3.4" fill="#22D3EE" />
      <circle cx="31.5" cy="62" r="2.8" fill="#22D3EE" />
      <circle cx="66" cy="72" r="3" fill="#22D3EE" />
      <circle cx="88.5" cy="59" r="3" fill="#22D3EE" />
    </svg>
  );
}

/**
 * RhasanAuthPage
 * Complete Sign In & Sign Up portal with Google, GitHub, Apple & Magic Link options,
 * eye-friendly Midnight Slate (Dark) and Calm Alabaster (Light) dual themes.
 */
export default function RhasanAuthPage() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [theme, setTheme] = useState<AuthTheme>("dark");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isDark = theme === "dark";
  const isSignUp = mode === "signup";

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleProviderAuth = (provider: string) => {
    showToast(`Continuing with ${provider}…`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast("Please enter a valid email address.");
      return;
    }
    if (isSignUp && !fullName.trim()) {
      showToast("Please enter your full name.");
      return;
    }
    if (password.length < 6) {
      showToast("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast(
        isSignUp
          ? `Welcome to RhasanStudio, ${fullName || "builder"}!`
          : `Signed in as ${email}`
      );
    }, 650);
  };

  return (
    <div
      className={`relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden p-4 pt-16 transition-colors duration-500 sm:p-6 lg:pt-20 ${
        isDark
          ? "bg-[#0F172A] text-[#F1F5F9]"
          : "bg-[#F4F8FB] text-[#0F172A]"
      }`}
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed -left-32 -top-32 h-96 w-96 rounded-full blur-3xl ${
          isDark ? "bg-cyan-500/15" : "bg-sky-300/40"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed -bottom-32 -right-32 h-96 w-96 rounded-full blur-3xl ${
          isDark ? "bg-indigo-500/15" : "bg-teal-300/35"
        }`}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 max-w-xs rounded-xl border px-4 py-3 font-mono text-xs shadow-2xl backdrop-blur-md transition-all ${
            isDark
              ? "border-cyan-400/40 bg-[#1E293B]/95 text-[#F1F5F9]"
              : "border-teal-600/30 bg-white/95 text-[#0F172A]"
          }`}
        >
          {toast}
        </div>
      )}

      {/* Theme Toggle — in flow so it can never sit under the fixed navbar */}
      <div className="relative z-20 mb-4 flex w-full max-w-4xl justify-end">
        <button
          type="button"
          onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-semibold shadow-md backdrop-blur-md transition ${
            isDark
              ? "border-white/15 bg-[#1E293B]/85 text-[#F1F5F9] hover:border-cyan-400"
              : "border-teal-700/20 bg-white/85 text-[#0F172A] hover:border-teal-700"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full ${
              isDark ? "bg-sky-400" : "bg-amber-600"
            }`}
          />
          {isDark ? "Dark Mode" : "Light Mode"}
        </button>
      </div>

      {/* Main Auth Card */}
      <div
        className={`relative z-10 mt-20 grid w-full max-w-4xl overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-xl transition-colors md:mt-0 md:grid-cols-12 ${
          isDark
            ? "border-white/10 bg-[#1E293B]/80"
            : "border-slate-200/80 bg-white/90"
        }`}
      >
        {/* Left Brand Panel */}
        <div
          className={`hidden flex-col justify-between p-8 md:col-span-5 md:flex lg:p-10 ${
            isDark
              ? "border-r border-white/10 bg-[#0F172A]/60"
              : "border-r border-slate-200/80 bg-gradient-to-br from-sky-50 via-cyan-50/60 to-teal-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <RhasanAuthLogo size={42} />
            <div className="leading-none">
              <div className="text-lg font-extrabold uppercase tracking-[0.12em]">
                Rhasan <span className={isDark ? "text-cyan-400" : "text-teal-700"}>Studio</span>
              </div>
              <div
                className={`mt-1 font-mono text-[9px] uppercase tracking-[0.24em] ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                AI • Rust • REA • 3D
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight lg:text-3xl">
              Build faster with{" "}
              <span className={isDark ? "text-sky-400" : "text-teal-700"}>
                pixel-perfect precision.
              </span>
            </h2>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Access your agency dashboard, AI workflows, real-time Rust microservices,
              and 3D WebGL assets from one unified workspace.
            </p>
            <div className="flex flex-wrap gap-2 pt-2 font-mono text-[10px]">
              <span
                className={`rounded-full border px-2.5 py-1 ${
                  isDark
                    ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                    : "border-teal-600/25 bg-teal-600/10 text-teal-800"
                }`}
              >
                ● 99.98% Uptime
              </span>
              <span
                className={`rounded-full border px-2.5 py-1 ${
                  isDark
                    ? "border-sky-400/30 bg-sky-400/10 text-sky-300"
                    : "border-sky-700/25 bg-sky-600/10 text-sky-900"
                }`}
              >
                &lt;5ms Edge Auth
              </span>
            </div>
          </div>

          <p className={`font-mono text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            © 2026 RhasanStudio • Secured with OAuth 2.0
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-8 md:col-span-7 lg:p-10">
          {/* Mobile Brand Header */}
          <div className="mb-6 flex items-center gap-3 md:hidden">
            <RhasanAuthLogo size={36} />
            <span className="text-base font-extrabold uppercase tracking-[0.12em]">
              Rhasan <span className={isDark ? "text-cyan-400" : "text-teal-700"}>Studio</span>
            </span>
          </div>

          {/* Sign In / Sign Up Segmented Switcher */}
          <div
            className={`mb-6 grid grid-cols-2 rounded-xl p-1 ${
              isDark ? "bg-[#0F172A]/70" : "bg-slate-100"
            }`}
          >
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                !isSignUp
                  ? isDark
                    ? "bg-[#1E293B] text-white shadow"
                    : "bg-white text-slate-900 shadow"
                  : isDark
                  ? "text-slate-400 hover:text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                isSignUp
                  ? isDark
                    ? "bg-[#1E293B] text-white shadow"
                    : "bg-white text-slate-900 shadow"
                  : isDark
                  ? "text-slate-400 hover:text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight">
              {isSignUp ? "Create your workspace" : "Welcome back"}
            </h1>
            <p className={`mt-1 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              {isSignUp
                ? "Start building with Google, GitHub, or your email."
                : "Sign in to continue to your RhasanStudio dashboard."}
            </p>
          </div>

          {/* Social OAuth Options */}
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Google */}
            <button
              type="button"
              onClick={() => handleProviderAuth("Google")}
              className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                isDark
                  ? "border-white/15 bg-[#0F172A]/60 text-slate-100 hover:border-sky-400/60 hover:bg-[#0F172A]"
                  : "border-slate-300 bg-white text-slate-800 hover:border-teal-600/60 hover:bg-slate-50"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1C6.23 6.87 8.88 4.76 12 4.76z"
                />
              </svg>
              Google
            </button>

            {/* GitHub */}
            <button
              type="button"
              onClick={() => handleProviderAuth("GitHub")}
              className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                isDark
                  ? "border-white/15 bg-[#0F172A]/60 text-slate-100 hover:border-sky-400/60 hover:bg-[#0F172A]"
                  : "border-slate-300 bg-white text-slate-800 hover:border-teal-600/60 hover:bg-slate-50"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
              GitHub
            </button>

            {/* Apple */}
            <button
              type="button"
              onClick={() => handleProviderAuth("Apple")}
              className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                isDark
                  ? "border-white/15 bg-[#0F172A]/60 text-slate-100 hover:border-sky-400/60 hover:bg-[#0F172A]"
                  : "border-slate-300 bg-white text-slate-800 hover:border-teal-600/60 hover:bg-slate-50"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.36 1.43c0 1.14-.42 2.2-1.2 3-.88.91-2.08 1.5-3.2 1.42-.14-1.08.39-2.21 1.15-2.99.83-.85 2.2-1.46 3.25-1.43zM20.5 17.27c-.56 1.29-.83 1.87-1.56 3.01-.99 1.56-2.39 3.5-4.12 3.51-1.54.01-1.94-.99-4.03-.98-2.09.01-2.53 1-4.07.98-1.73-.01-3.05-1.76-4.04-3.32-2.77-4.34-3.06-9.43-1.35-12.14 1.21-1.91 3.12-3.03 4.92-3.03 1.83 0 2.98 1.01 4.49 1.01 1.47 0 2.36-1.01 4.48-1.01 1.6 0 3.29.87 4.5 2.38-3.96 2.17-3.32 7.82.78 9.59z" />
              </svg>
              Apple
            </button>

            {/* Magic Link / Passkey */}
            <button
              type="button"
              onClick={() => handleProviderAuth("Magic Link")}
              className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                isDark
                  ? "border-white/15 bg-[#0F172A]/60 text-slate-100 hover:border-sky-400/60 hover:bg-[#0F172A]"
                  : "border-slate-300 bg-white text-slate-800 hover:border-teal-600/60 hover:bg-slate-50"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              Magic Link
            </button>
          </div>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className={`h-px flex-1 ${isDark ? "bg-white/10" : "bg-slate-200"}`} />
            <span className={`font-mono text-[10px] uppercase tracking-widest ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              or continue with email
            </span>
            <div className={`h-px flex-1 ${isDark ? "bg-white/10" : "bg-slate-200"}`} />
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className={`mb-1.5 block text-xs font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Rakibul Hasan"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition ${
                    isDark
                      ? "border-white/15 bg-[#0F172A]/70 text-white placeholder:text-slate-500 focus:border-sky-400"
                      : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-teal-600"
                  }`}
                />
              </div>
            )}

            <div>
              <label className={`mb-1.5 block text-xs font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@agency.com"
                className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition ${
                  isDark
                    ? "border-white/15 bg-[#0F172A]/70 text-white placeholder:text-slate-500 focus:border-sky-400"
                    : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-teal-600"
                }`}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className={`text-xs font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  Password
                </label>
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={() => showToast("Password reset link sent to your email.")}
                    className={`text-xs font-medium hover:underline ${
                      isDark ? "text-sky-400" : "text-teal-700"
                    }`}
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full rounded-xl border px-4 py-2.5 pr-16 text-sm outline-none transition ${
                    isDark
                      ? "border-white/15 bg-[#0F172A]/70 text-white placeholder:text-slate-500 focus:border-sky-400"
                      : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-teal-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] font-medium ${
                    isDark ? "text-slate-400 hover:text-sky-400" : "text-slate-500 hover:text-teal-700"
                  }`}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded accent-cyan-500"
                />
                <span className={isDark ? "text-slate-300" : "text-slate-600"}>
                  {isSignUp ? "I agree to Terms & Privacy" : "Remember this device"}
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`mt-2 w-full rounded-xl py-3 text-sm font-semibold shadow-lg transition disabled:opacity-60 ${
                isDark
                  ? "bg-sky-400 text-[#0F172A] shadow-sky-500/20 hover:bg-sky-300"
                  : "bg-teal-700 text-white shadow-teal-700/20 hover:bg-teal-800"
              }`}
            >
              {isSubmitting
                ? "Please wait…"
                : isSignUp
                ? "Create Account"
                : "Sign In"}
            </button>
          </form>

          <p className={`mt-6 text-center text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            {isSignUp ? "Already have an account?" : "New to RhasanStudio?"}{" "}
            <button
              type="button"
              onClick={() => setMode(isSignUp ? "signin" : "signup")}
              className={`font-semibold hover:underline ${
                isDark ? "text-sky-400" : "text-teal-700"
              }`}
            >
              {isSignUp ? "Sign In" : "Create one"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}