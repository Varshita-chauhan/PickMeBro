import type React from "react";

interface LoadingScreenProps {
  message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm">
      <div className="relative flex flex-col items-center gap-4 p-8 rounded-3xl bg-white/90 dark:bg-[#182635] border border-gray-200/80 dark:border-gray-800/80 shadow-2xl shadow-lavender/20">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-teal via-lavender to-coral animate-ping opacity-40" />
          <div className="absolute inset-2 rounded-[2rem] bg-background-light dark:bg-[#0f1a24] flex items-center justify-center">
            <div className="w-10 h-10 rounded-2xl bg-lavender flex items-center justify-center text-white text-2xl font-bold">
              <span className="-mt-1">🤙</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="font-heading text-lg font-semibold text-charcoal dark:text-white">
            Matching you with campus bros...
          </p>
          <p className="text-xs text-secondary-text dark:text-gray-400 max-w-xs">
            {message || "Pulling in requests, XP and routes. This wont take long."}
          </p>
        </div>
      </div>
    </div>
  );
};
