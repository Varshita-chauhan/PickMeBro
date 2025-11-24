import { useEffect, useState } from "react";

const DSU_EMAIL_REGEX = /@dsu\.edu\.in$/i;

interface ProfilePageProps {
  onAuthSuccess?: (email: string) => void;
  onLogout?: () => void;
  onBack?: () => void;
  userEmail?: string | null;
  initialXp?: number | null;
  initialWallet?: number | null;
}

export function ProfilePage({ onAuthSuccess, onLogout, onBack, userEmail, initialXp, initialWallet }: ProfilePageProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [xp, setXp] = useState<number | null>(initialXp ?? null);
  const [wallet, setWallet] = useState<number | null>(initialWallet ?? null);
  const [lastScoreDebug, setLastScoreDebug] = useState<string>("no score loaded yet");
  const xpProgress = Math.max(0, Math.min(100, xp ?? 0));

  useEffect(() => {
    if (initialXp != null) {
      setXp(initialXp);
    }
    if (initialWallet != null) {
      setWallet(initialWallet);
    }
  }, [initialXp, initialWallet]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!DSU_EMAIL_REGEX.test(trimmed)) {
      setSuccess(null);
      setError("Please use your DSU email ending with dsu.edu.in");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      setSuccess(null);
      const res = await fetch("http://localhost:4000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const body = await res.json();
      if (!res.ok) {
        setError(body?.error ?? "Something went wrong while signing up");
        return;
      }
      setSuccess("Check your DSU inbox for next steps (once email verification is wired up).");
      if (onAuthSuccess) {
        onAuthSuccess(trimmed);
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const isAuthed = !!userEmail;

  useEffect(() => {
    async function loadScore() {
      if (!userEmail) return;
      try {
        const res = await fetch(
          `http://localhost:4000/api/auth/score?email=${encodeURIComponent(userEmail)}`,
        );
        if (!res.ok) {
          setLastScoreDebug(`error status ${res.status}`);
          return;
        }
        const body = await res.json();
        setLastScoreDebug(JSON.stringify(body));
        const xpValue = typeof body.xp === "number" ? body.xp : Number(body.xp || 0) || 0;
        const walletValue =
          typeof body.wallet === "number" ? body.wallet : Number(body.wallet || 0) || 0;
        setXp(xpValue);
        setWallet(walletValue);
      } catch (err) {
        console.error("loadScore error", err);
        setLastScoreDebug("fetch failed");
      }
    }

    if (isAuthed) {
      void loadScore();
    }
  }, [isAuthed, userEmail]);

  if (!isAuthed) {
    return (
      <section className="py-12 w-full">
        <div className="w-full max-w-xl mx-auto bg-white/80 dark:bg-[#203444] rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-6 sm:p-8 shadow-lg shadow-lavender/10">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mb-4 inline-flex items-center gap-1 rounded-full px-3 h-8 text-xs font-medium text-secondary-text dark:text-gray-300 border border-gray-300/70 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-symbols-outlined !text-[18px]">arrow_back</span>
              Back
            </button>
          )}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-charcoal dark:text-white">
              {mode === "signup" ? "Join PickMeBro" : "Welcome back"}
            </h2>
            <div className="flex rounded-full bg-gray-100 dark:bg-gray-800 p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`px-3 py-1 rounded-full transition-colors ${
                  mode === "signup"
                    ? "bg-lavender text-white"
                    : "text-secondary-text dark:text-gray-400"
                }`}
              >
                Sign up
              </button>
              <button
                type="button"
                onClick={() => setMode("signin")}
                className={`px-3 py-1 rounded-full transition-colors ${
                  mode === "signin"
                    ? "bg-lavender text-white"
                    : "text-secondary-text dark:text-gray-400"
                }`}
              >
                Sign in
              </button>
            </div>
          </div>

          <p className="text-sm text-secondary-text dark:text-gray-400 mb-4 text-left">
            Use your campus email only. This keeps PickMeBro hyperlocal and safe for your college community.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="text-sm text-red-500 bg-red-50 dark:bg-red-900/30 border border-red-200/60 dark:border-red-800/60 rounded-md px-3 py-2">
                {error}
              </div>
            )}
            {success && (
              <div className="text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200/60 dark:border-emerald-800/60 rounded-md px-3 py-2">
                {success}
              </div>
            )}
            <div className="flex flex-col gap-1 text-left">
              <label className="text-sm font-medium text-charcoal dark:text-gray-100">College email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-gray-300/70 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-charcoal dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-lavender/80"
                placeholder="you@dsu.edu.in"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-6 bg-lavender text-white text-sm font-bold leading-normal tracking-wide shadow-lg shadow-lavender/30 hover:scale-105 transition-transform disabled:opacity-60 disabled:hover:scale-100"
            >
              {submitting
                ? "Saving..."
                : mode === "signup"
                ? "Continue with DSU email"
                : "Sign in with DSU email"}
            </button>
          </form>

          <p className="mt-4 text-[11px] text-secondary-text dark:text-gray-500 text-left">
            Once you sign in, this tab turns into your gamified dashboard with XP, badges and wallet. 🤙
          </p>
        </div>
      </section>
    );
  }

  // Gamified dashboard view when logged in
  return (
    <section className="py-12 w-full">
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-8">
      <div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mb-3 inline-flex items-center gap-1 rounded-full px-3 h-8 text-xs font-medium text-secondary-text dark:text-gray-300 border border-gray-300/70 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined !text-[18px]">arrow_back</span>
            Back
          </button>
        )}
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal dark:text-white mb-2">
          Hey, {userEmail}
        </h2>
        <p className="text-secondary-text dark:text-gray-400">
          Welcome to your PickMeBro dashboard. Earn XP by helping others, complete streaks, and unlock badges.
        </p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center rounded-full px-4 h-10 text-sm font-medium text-secondary-text dark:text-gray-300 border border-gray-300/70 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Log out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-5 flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-secondary-text dark:text-gray-400 uppercase tracking-wide">
            Level & XP
          </h3>
          <p className="text-2xl font-bold text-lavender">{xp ?? 0} XP</p>
          <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal to-lavender transition-all duration-500"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
          <p className="text-xs text-secondary-text dark:text-gray-500">Earn 10 XP for accepting and 10 XP for
            completing each task.</p>
        </div>

        <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-5 flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-secondary-text dark:text-gray-400 uppercase tracking-wide">
            Wallet
          </h3>
          <p className="text-2xl font-bold text-emerald-400">₹ {wallet ?? 0}</p>
          <p className="text-xs text-secondary-text dark:text-gray-500">Complete tasks to earn tips from your peers.</p>
          <p className="mt-1 text-[10px] text-secondary-text dark:text-gray-500 break-all">
            debug score: {lastScoreDebug}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-5 flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-secondary-text dark:text-gray-400 uppercase tracking-wide">
            Streak
          </h3>
          <p className="text-2xl font-bold text-coral">0 days</p>
          <p className="text-xs text-secondary-text dark:text-gray-500">Help someone every day to build your streak.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#203444] p-5">
        <h3 className="text-sm font-semibold text-secondary-text dark:text-gray-400 uppercase tracking-wide mb-4">
          Badges (coming soon)
        </h3>
        <div className="flex flex-wrap gap-3 text-sm text-secondary-text dark:text-gray-400">
          <span className="inline-flex items-center gap-1 rounded-full border border-lavender/50 bg-lavender/10 px-3 py-1">
            <span className="material-symbols-outlined !text-[16px]">military_tech</span>
            First Favor
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-teal/50 bg-teal/10 px-3 py-1">
            <span className="material-symbols-outlined !text-[16px]">local_fire_department</span>
            7-day Streak
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-coral/50 bg-coral/10 px-3 py-1">
            <span className="material-symbols-outlined !text-[16px]">star</span>
            Campus MVP
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}
