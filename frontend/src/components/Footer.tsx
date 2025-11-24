export function Footer() {
  return (
    <footer className="w-full bg-gray-100 dark:bg-[#15242f] mt-8">
      <div className="w-full max-w-6xl mx-auto px-6 lg:px-16 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="size-6 text-lavender">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor" />
                </svg>
              </div>
              <h2 className="font-heading text-xl font-bold text-charcoal dark:text-white">PickMeBro</h2>
            </div>
            <p className="text-sm text-secondary-text dark:text-gray-400">Instant help from peers around you.</p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-charcoal dark:text-white">Company</h4>
            <a
              href="#"
              className="text-sm text-secondary-text dark:text-gray-400 hover:text-lavender transition-colors"
            >
              About Us
            </a>
            <a
              href="#"
              className="text-sm text-secondary-text dark:text-gray-400 hover:text-lavender transition-colors"
            >
              Careers
            </a>
            <a
              href="#"
              className="text-sm text-secondary-text dark:text-gray-400 hover:text-lavender transition-colors"
            >
              Safety
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-charcoal dark:text-white">Support</h4>
            <a
              href="#"
              className="text-sm text-secondary-text dark:text-gray-400 hover:text-lavender transition-colors"
            >
              Help Center
            </a>
            <a
              href="#"
              className="text-sm text-secondary-text dark:text-gray-400 hover:text-lavender transition-colors"
            >
              Contact Us
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-charcoal dark:text-white">Legal</h4>
            <a
              href="#"
              className="text-sm text-secondary-text dark:text-gray-400 hover:text-lavender transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-secondary-text dark:text-gray-400 hover:text-lavender transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200/80 dark:border-gray-800/80 text-center text-sm text-secondary-text dark:text-gray-400">
          © 2024 PickMeBro Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
