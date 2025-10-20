import { NavLink } from "react-router-dom";
import { HomeIcon, WalletIcon, CreditCardIcon, ChartBarIcon } from "./icons";

/**
 * Sidebar Navigation Component
 * - Desktop: Always visible sidebar
 * - Mobile: Drawer that slides in/out
 */
export const Sidebar = ({ isOpen, onClose, isMobile }) => {
  const navItems = [
    { to: "/", icon: HomeIcon, label: "Dashboard", end: true },
    { to: "/budget", icon: WalletIcon, label: "Budget" },
    { to: "/transactions", icon: CreditCardIcon, label: "Transactions" },
    { to: "/reports", icon: ChartBarIcon, label: "Reports" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-[#222222] bg-opacity-60 z-40 animate-fadeIn"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          w-64 bg-[#d9d9d9] border-r-[3px] border-[#222222] min-h-screen flex flex-col
          ${
            isMobile
              ? "fixed top-0 left-0 z-50 transition-transform duration-300 ease-in-out"
              : ""
          }
          ${isMobile && !isOpen ? "-translate-x-full" : "translate-x-0"}
        `}
      >
        {/* Logo/Brand */}
        <div className="p-6 border-b-[3px] border-[#222222] bg-white">
          <h1 className="text-2xl font-bold text-[#222222] tracking-tight">
            💰 ExpenseTracker
          </h1>
          <p className="text-xs text-[#222222] mt-2 font-bold uppercase tracking-wider">
            Manage Your Finances
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={isMobile ? onClose : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3.5 transition-all duration-200 font-bold text-sm tracking-wide relative overflow-hidden group ${
                      isActive
                        ? "bg-[#0e4c92] text-white border-[3px] border-[#222222] neo-shadow-sm"
                        : "text-[#222222] hover:bg-white border-[3px] border-transparent hover:border-[#222222] hover:neo-shadow-sm"
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Section */}
        <div className="p-4 border-t-[3px] border-[#222222] bg-white">
          <div className="flex items-center gap-3 px-4 py-3 bg-[#0e4c92] border-[3px] border-[#222222] neo-shadow-sm">
            <div className="w-10 h-10 bg-white flex items-center justify-center border-[2px] border-[#222222] transform -rotate-6">
              <span className="text-[#0e4c92] font-bold text-lg transform rotate-6">
                U
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">User Account</p>
              <p className="text-xs text-white font-semibold">
                user@example.com
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
