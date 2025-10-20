import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { useMobileNav } from "@hooks";

/**
 * Main application layout with sidebar and content area
 * - Responsive layout with mobile drawer navigation
 */
export const AppLayout = () => {
  const { isOpen, isMobile, open, close } = useMobileNav();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar isOpen={isOpen} onClose={close} isMobile={isMobile} />

      <main className="flex-1 overflow-auto w-full">
        {/* Mobile Header with Hamburger Menu */}
        {isMobile && (
          <div className="sticky top-0 z-30 bg-white border-b-[3px] border-[#222222] px-4 py-4">
            <button
              onClick={open}
              className="flex items-center justify-center w-10 h-10 bg-[#0e4c92] border-[3px] border-[#222222] neo-shadow-sm hover:neo-shadow-md transition-all"
              aria-label="Open navigation menu"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
