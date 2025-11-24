import type { TabKey } from "../types";

interface HomePageProps {
  onNavigate: (tab: TabKey) => void;
  isAuthed: boolean;
}

export function HomePage({ onNavigate, isAuthed }: HomePageProps) {
  return (
    <div className="w-full flex flex-col items-center">
      <section className="relative py-20 text-center w-full">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-teal/30 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-coral/30 rounded-full blur-2xl" />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tighter text-charcoal dark:text-white sm:text-5xl md:text-6xl">
              PickMeBro — Need Something?
              <br className="hidden sm:block" /> Just Ask.
            </h1>
            <h2 className="text-lg font-normal text-secondary-text dark:text-gray-400">
              Instant help from peers around you.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate(isAuthed ? "make" : "profile")}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-lavender text-white text-base font-bold leading-normal tracking-wide shadow-lg shadow-lavender/30 hover:scale-105 transition-transform"
            >
              <span className="truncate">Request Something</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(isAuthed ? "tasks" : "profile")}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-coral text-white text-base font-bold leading-normal tracking-wide shadow-lg shadow-coral/30 hover:scale-105 transition-transform"
            >
              <span className="truncate">I'm going</span>
            </button>
          </div>
          <div className="mt-12 w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="relative flex flex-col items-center justify-end p-4 h-64 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800/50">
              <img
                className="absolute inset-0 w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBwW1XTpXRVRwNSwA0qyz5ctu53HZN4o8Bk5D-UXKOACaCM4dhPAjap2Fum6liE0NZHTr0UDaJfbB_920E9okBIgSDKmPAnVCCdMdyT-QsFiyBsrSTMOsCZs1RnOTpqWrwEiQ49NrFt8vfNg0bTggfdkLpRpB-v3uUlLWpmYCAuRCx8dhlJJI2OhuG5urGZSH2f0itHzCKQjk7iqb_Ne7SH-ExCbKeHmnzHMuv9XVu8gJvIKgU7bP0SSkj3bWNgtVyB6bd6srFH1g"
                alt="Two students studying together with books and a laptop"
              />
            </div>
            <div className="relative flex flex-col items-center justify-end p-4 h-64 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800/50">
              <img
                className="absolute inset-0 w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwjBzy6LY-TEjtNYJfNOEnxLg7749tehiTCLZd4UgGEXqJawsuaOKqZHtZ8cm0m9f4awEyCAAa9_oXnuEqCZ1-rs1S21ddOWcRyP3yshNITt2t2mNRahAh09G_dlnoXLejssEPeQnwPswh9AnlcCFzo00NkZ7M8nW7w0rwi0xZvrV-D9uucZTD1km9oZaTXnQnSMJ1BhqEmyUflvYYS2AH6sMXdASkQEj-QDkVYNblPFla5ThFXg40eVuaUDcZ7t44LpETS6iqXnk"
                alt="A group of diverse students laughing and working together outdoors"
              />
            </div>
            <div className="relative flex flex-col items-center justify-end p-4 h-64 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800/50">
              <img
                className="absolute inset-0 w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXVKJJBLcuX9MO9_KCz9stu1U9aeKFMcWx8pw8STPVnZJyVp_TiQ-LI4TMrkr24OL0Rnt2FO4JSUR2d2aeXhD_kWFmgHj2JCLFZHl473xKpYFbkgyFhQuNDXmL13uVsGiPUiCe_7-VRuxKjMJUZMqRLj9vaZ1LNsh_T9nwEviaNlLOSFsVqdy8RaA3YArgvYvMUn73x_1pGJz3Kz0nFuUUJmZhGEDbNi82YBBE-E6RvqnIp9z2r_zrKmMlSl2HIm4H4EOh6cYz_g4"
                alt="A student raises their hand in a classroom setting"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 w-full">
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-center pb-12 text-charcoal dark:text-white">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center gap-4 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/50 dark:bg-[#203444] p-6">
            <div className="flex items-center justify-center size-12 rounded-full bg-lavender/20 text-lavender">
              <span className="material-symbols-outlined" style={{ fontSize: 28 }}>
                add_comment
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold leading-tight text-charcoal dark:text-white">1. Ask</h3>
              <p className="text-secondary-text dark:text-gray-400 text-sm font-normal leading-normal">
                Post a request for anything you need, from notes to a ride.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-4 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/50 dark:bg-[#203444] p-6">
            <div className="flex items-center justify-center size-12 rounded-full bg-coral/20 text-coral">
              <span className="material-symbols-outlined" style={{ fontSize: 28 }}>
                groups
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold leading-tight text-charcoal dark:text-white">2. Connect</h3>
              <p className="text-secondary-text dark:text-gray-400 text-sm font-normal leading-normal">
                A nearby peer accepts your request and you get connected instantly.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-4 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/50 dark:bg-[#203444] p-6">
            <div className="flex items-center justify-center size-12 rounded-full bg-teal/20 text-teal">
              <span className="material-symbols-outlined" style={{ fontSize: 28 }}>
                celebration
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold leading-tight text-charcoal dark:text-white">3. Get Help</h3>
              <p className="text-secondary-text dark:text-gray-400 text-sm font-normal leading-normal">
                Meet up, get your task done, and say thanks!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal dark:text-white">
              Trust-driven &amp; Community-focused
            </h2>
            <p className="text-secondary-text dark:text-gray-400">
              We've built PickMeBro with safety and community at its core. Every interaction is designed to be
              friendly, secure, and supportive.
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-lavender mt-1">location_on</span>
                <div className="flex flex-col">
                  <h4 className="font-bold text-charcoal dark:text-white">Hyperlocal</h4>
                  <p className="text-sm text-secondary-text dark:text-gray-400">Find help from students right on your campus.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-lavender mt-1">verified_user</span>
                <div className="flex flex-col">
                  <h4 className="font-bold text-charcoal dark:text-white">Peer-Vetted</h4>
                  <p className="text-sm text-secondary-text dark:text-gray-400">Community ratings and profiles help build trust.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-lavender mt-1">notifications_active</span>
                <div className="flex flex-col">
                  <h4 className="font-bold text-charcoal dark:text-white">Instant Notifications</h4>
                  <p className="text-sm text-secondary-text dark:text-gray-400">Get notified the moment someone can help.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-lavender mt-1">lock</span>
                <div className="flex flex-col">
                  <h4 className="font-bold text-charcoal dark:text-white">Secure Messaging</h4>
                  <p className="text-sm text-secondary-text dark:text-gray-400">Chat safely within the app without sharing numbers.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-96 rounded-xl bg-gray-100 dark:bg-gray-800/50">
            <img
              className="w-full h-full object-cover rounded-xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBehmkIAc4Sx-6uvg3sa5ZaChvzZaQorsq4DWoJVahbOJkkUCWfsr6SY8EK8LuOkeAi2REXM19w91hu_Sq6WDJ-ZW4C1BIh4vGXZLVJk8OS_53dZJR3bfrbJxTCl_6WyPvd6GqyfVAv6un-2cTfo04D20XU-HPzG_aIBOoWPUxIN0D3wLQqPEKTfzO5yZDZXiH7KBeDUaKOmyEseVUi6wyudv5zwJrHxdvTXA8zk7s94ezPH-YfIQEI0-0c1wTZRt6DPZnG2sQNNGc"
              alt="Two people shaking hands over a business deal in a modern office"
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-center pb-12 text-charcoal dark:text-white">
          What Our Bros Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-[#203444] p-6 border border-gray-200/80 dark:border-gray-800/80">
            <p className="text-secondary-text dark:text-gray-300">
              "Saved me during finals week! I needed notes for a lecture I missed and got them within 30 minutes.
              Lifesaver!"
            </p>
            <div className="flex items-center gap-3 mt-auto">
              <img
                className="size-10 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByHd_KuA1a8eTMXRv2MU8bf0dWVdlz4f-Un_1qCe73FS3csHMtGjv-rwQKm6mTs1ITTtnslsFbOme5WKcI_uKrncRwrfHLmYd7qLwYccvVCLb7fqIMVgS0sio8vPun8YR4GW7Zb6gbUtcvhUpcY1Pel7m2jW7df5vViN3XlmoJJrcvM2u-UZP-0VDb5wZC5auvG441wZQR2xfDz6-Z0zWVVCd1voe2yk2Qk3XrVWN9RVNMk2MPmzvVBRK_-SNzLgwL66hQMllK4kI"
                alt="Avatar of a male user"
              />
              <div className="flex flex-col">
                <p className="font-bold text-sm text-charcoal dark:text-white">Alex Johnson</p>
                <p className="text-xs text-secondary-text dark:text-gray-400">Sophomore</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-[#203444] p-6 border border-gray-200/80 dark:border-gray-800/80">
            <p className="text-secondary-text dark:text-gray-300">
              "I needed someone to help me move a mini-fridge and posted on PickMeBro. A friendly bro from my dorm
              helped me out. So much easier than bugging my friends."
            </p>
            <div className="flex items-center gap-3 mt-auto">
              <img
                className="size-10 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1l4BEDGfXaaOefYEfitukX58lLHZ5RqJZBwjZfASmGhLAKfdmM-AcafprdtkIUVUHcdl-vT5RSqSbGdsu3smOP4vsp--tWd2uUfPoCrMDcAZ8Nugq58IEErQPhIu0RnHn5J1xyEIEQs-2TYhkFuY5skBFi4YQa07N46kZOOfnyfBTAuw0CD5mHkZPN1UTUwIX_Ng_hDX2PAKgzyIEPNh-yUvAYnxx3dWApZi86lzEE3xtLdl9cRSKkbxp9IS3m5rWMxlN4cL-Kb4"
                alt="Avatar of a female user"
              />
              <div className="flex flex-col">
                <p className="font-bold text-sm text-charcoal dark:text-white">Jessica Chen</p>
                <p className="text-xs text-secondary-text dark:text-gray-400">Junior</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-[#203444] p-6 border border-gray-200/80 dark:border-gray-800/80">
            <p className="text-secondary-text dark:text-gray-300">
              "The coolest part is meeting new people on campus. It feels like a real community where everyone's
              willing to help each other out."
            </p>
            <div className="flex items-center gap-3 mt-auto">
              <img
                className="size-10 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL67TEMAgHB9jQRMLc02nrllQO6sYP0J6Wto9PzSGuNv9LbbvOQJ0iRJKXkQ7UcpfjgEUpzg3EySiv6hHdFARs867Xns40GXDREB2AWMgxkVH3f9NqwOIAEAnx9u0VbUx3o2e-XLUl0dY1HQqWazYWMjc0v8eAourVA1pkliJnWAvssazCDEUpfxT2jubAmpCtFzDdSEUtbpWH32euZBTjoJfKyn2A1dHyuVqGnNbperwhWT_71nYOsFFCsTm3aarC1pIYUfQB-kM"
                alt="Avatar of a male user with a beard"
              />
              <div className="flex flex-col">
                <p className="font-bold text-sm text-charcoal dark:text-white">Mike Davis</p>
                <p className="text-xs text-secondary-text dark:text-gray-400">Senior</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!isAuthed && (
        <section className="py-20">
          <div className="relative flex flex-col items-center justify-center text-center gap-6 bg-lavender text-white rounded-xl p-12 overflow-hidden">
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/10 rounded-full" />
            <div className="absolute -top-10 -right-20 w-56 h-56 bg-white/10 rounded-full" />
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight max-w-lg z-10">
              Ready to Join the Community?
            </h2>
            <p className="max-w-md z-10">
              Sign up in seconds and start getting the help you need from other students on campus. Your community is
              waiting!
            </p>
            <button
              type="button"
              onClick={() => onNavigate("profile")}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 bg-white text-lavender text-base font-bold leading-normal tracking-wide shadow-lg z-10 hover:scale-105 transition-transform"
            >
              <span className="truncate">Sign Up for Free</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
