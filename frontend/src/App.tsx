import { type FormEvent, useEffect, useState } from "react";
import { createRequest, fetchRequests } from "./api";
import type { TabKey, MakeRequestFormState } from "./types";
import { HomePage } from "./pages/HomePage";
import { MakeRequestPage } from "./pages/MakeRequestPage";
import { TasksPage } from "./pages/TasksPage";
import { ProfilePage } from "./pages/ProfilePage";
import { MapPage } from "./pages/MapPage";
import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [requests, setRequests] = useState<Awaited<ReturnType<typeof fetchRequests>>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [initialLoading, setInitialLoading] = useState(true);
  const [score, setScore] = useState<{ xp: number; wallet: number } | null>(null);

  const [form, setForm] = useState<MakeRequestFormState>({
    description: "",
    category: "essentials",
    urgency: "normal",
    pickup_location: "",
    drop_location: "",
    suggested_tip: "",
    pickup_lat: null,
    pickup_lng: null,
    drop_lat: null,
    drop_lng: null,
  });

  async function refreshScore() {
    if (!userEmail) return;
    try {
      const res = await fetch(
        `http://localhost:4000/api/auth/score?email=${encodeURIComponent(userEmail)}`,
      );
      if (!res.ok) return;
      const body = await res.json();
      const xpValue = typeof body.xp === "number" ? body.xp : Number(body.xp || 0) || 0;
      const walletValue =
        typeof body.wallet === "number" ? body.wallet : Number(body.wallet || 0) || 0;
      setScore({ xp: xpValue, wallet: walletValue });
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("pickmebro_user_email");
      if (stored) {
        setUserEmail(stored);
      }
    } catch {
      // ignore
    }
    try {
      const storedTheme = window.localStorage.getItem("pickmebro_theme");
      if (storedTheme === "light" || storedTheme === "dark") {
        setTheme(storedTheme);
      }
    } catch {
      // ignore
    }

    void loadRequests();
  }, []);

  useEffect(() => {
    try {
      if (userEmail) {
        window.localStorage.setItem("pickmebro_user_email", userEmail);
      } else {
        window.localStorage.removeItem("pickmebro_user_email");
      }
    } catch {
      // ignore
    }
  }, [userEmail]);

  useEffect(() => {
    if (userEmail) {
      void refreshScore();
    } else {
      setScore(null);
    }
  }, [userEmail]);

  useEffect(() => {
    try {
      window.localStorage.setItem("pickmebro_theme", theme);
    } catch {
      // ignore
    }

    const root = document.documentElement;
    const body = document.body;
    if (theme === "dark") {
      root.classList.add("dark");
      body.classList.add("bg-background-dark");
      body.classList.remove("bg-background-light");
    } else {
      root.classList.remove("dark");
      body.classList.add("bg-background-light");
      body.classList.remove("bg-background-dark");
    }
  }, [theme]);

  const selectedRequest = selectedRequestId
    ? requests.find((r) => r.id === selectedRequestId) ?? null
    : null;

  useEffect(() => {
    if (activeTab === "tasks") {
      void loadRequests();
    }
  }, [activeTab]);

  async function loadRequests() {
    try {
      if (!requests.length) {
        setInitialLoading(true);
      }
      setLoading(true);
      setError(null);
      const data = await fetchRequests();
      setRequests(data);
    } catch {
      setError("Failed to load requests");
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await createRequest({
        requester_id: null,
        category: form.category,
        description: form.description,
        urgency: form.urgency,
        pickup_location: form.pickup_location,
        pickup_lat: form.pickup_lat,
        pickup_lng: form.pickup_lng,
        drop_location: form.drop_location,
        drop_lat: form.drop_lat,
        drop_lng: form.drop_lng,
        suggested_tip: form.suggested_tip ? Number(form.suggested_tip) : null,
      });
      setForm({
        description: "",
        category: "essentials",
        urgency: "normal",
        pickup_location: "",
        drop_location: "",
        suggested_tip: "",
        pickup_lat: null,
        pickup_lng: null,
        drop_lat: null,
        drop_lng: null,
      });
      setActiveTab("tasks");
      await loadRequests();
    } catch {
      setError("Failed to create request");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      {initialLoading && <LoadingScreen />}
      <NavBar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        userEmail={userEmail}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
      />

      <main className="w-full mx-auto px-6 lg:px-16 flex-1 pt-20">
        {activeTab === "home" && <HomePage onNavigate={setActiveTab} isAuthed={!!userEmail} />}
        {activeTab === "make" && (
          <MakeRequestPage
            form={form}
            loading={loading}
            error={error}
            setForm={setForm}
            onSubmit={handleSubmit}
            onBack={() => setActiveTab("home")}
          />
        )}
        {activeTab === "tasks" && (
          <TasksPage
            requests={requests}
            loading={loading}
            error={error}
            onRefresh={loadRequests}
            onSelectRequest={(req) => {
              setSelectedRequestId(req.id);
              setActiveTab("map");
            }}
            onBack={() => setActiveTab("home")}
          />
        )}
        {activeTab === "profile" && (
          <ProfilePage
            userEmail={userEmail}
            initialXp={score?.xp ?? null}
            initialWallet={score?.wallet ?? null}
            onAuthSuccess={(email: string) => {
              setUserEmail(email);
              setActiveTab("home");
            }}
            onLogout={() => {
              setUserEmail(null);
              setActiveTab("home");
            }}
            onBack={() => setActiveTab("home")}
          />
        )}
        {activeTab === "map" && (
          <MapPage
            request={selectedRequest}
            helperEmail={userEmail}
            onStatusChange={() => {
              void loadRequests();
              void refreshScore();
            }}
            onBack={() => setActiveTab("tasks")}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
