import type { TabKey } from "../types";

interface NavBarProps {
  activeTab: TabKey;
  onChangeTab: (tab: TabKey) => void;
  userEmail: string | null;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function NavBar({ activeTab, onChangeTab, userEmail, theme, onToggleTheme }: NavBarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b border-gray-200/50 dark:border-gray-800/50">
          <div className="flex items-center gap-4">
            <div className="size-6 text-lavender">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor" />
              </svg>
            </div>
            <h2 className="font-heading text-xl font-bold tracking-tight text-charcoal dark:text-white">PickMeBro</h2>
          </div>
          <nav className="hidden md:flex flex-1 justify-center items-center gap-8">
            <button
              type="button"
              onClick={() => onChangeTab("home")}
              className={`text-sm font-medium transition-colors ${
                activeTab === "home" ? "text-lavender" : "text-gray-400 hover:text-lavender"
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onChangeTab("make")}
              className={`text-sm font-medium transition-colors ${
                activeTab === "make" ? "text-lavender" : "text-gray-400 hover:text-lavender"
              }`}
            >
              Make Request
            </button>
            <button
              type="button"
              onClick={() => onChangeTab("tasks")}
              className={`text-sm font-medium transition-colors ${
                activeTab === "tasks" ? "text-lavender" : "text-gray-400 hover:text-lavender"
              }`}
            >
              My Tasks
            </button>
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-center size-10 rounded-full bg-gray-200 dark:bg-gray-700/50 text-charcoal dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              <span className="material-symbols-outlined dark:hidden !text-[20px]">light_mode</span>
              <span className="material-symbols-outlined hidden dark:inline !text-[20px]">dark_mode</span>
            </button>
            {userEmail ? (
              <button
                type="button"
                onClick={() => onChangeTab("profile")}
                className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-5 bg-lavender text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors"
              >
                <span className="truncate">Profile</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onChangeTab("profile")}
                className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-5 bg-lavender text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors"
              >
                <span className="truncate">Sign In / Sign Up</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
