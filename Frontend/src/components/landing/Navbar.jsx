import React, { useEffect, useState } from "react";
import ProfileMenu from "../ProfileMenu";
import ThemeToggle from "../theme/ThemeToggle";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#features", label: "Features" },
  { href: "#ai-chat", label: "AI Assistant" },
  { href: "#contact", label: "Contact" },
];

const Navbar = ({
  isLoggedIn,
  user,
  onLogin,
  onRegister,
  onLogout,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Floating glass capsule kicks in once the page has scrolled a little —
  // purely a visual state, doesn't touch auth/menu logic below.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 z-50 w-full flex justify-center pointer-events-none">
      <nav
        className={`navbar-capsule pointer-events-auto w-full border-b backdrop-blur-md ${
          scrolled
            ? "mt-3 max-w-6xl rounded-2xl border-white/10 bg-brand-dark/80 shadow-[0_8px_40px_-12px_rgba(139,92,246,0.35)]"
            : "mt-0 max-w-full rounded-none border-white/10 bg-brand-dark/90"
        }`}
      >
        {/* Navbar Container */}
        <div className="max-w-7xl mx-auto px-6 py-4">

          {/* Main Navbar Row */}
          <div className="flex items-center justify-between">

            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group">
              <div className="relative w-10 h-10 rounded-xl flex items-center justify-center shadow-sm bg-gradient-to-br from-brand-blue to-purple-500">
                <div className="absolute inset-0 rounded-xl bg-brand-blue/50 blur-md opacity-0 group-hover:opacity-70 transition-opacity duration-300" />
                <span className="relative text-white font-bold text-lg">
                  AI
                </span>
              </div>

              <span className="text-xl font-bold text-white">
                AI Learning Hub
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative text-gray-300 hover:text-white transition-colors duration-200 group"
                >
                  {link.label}
                  <span className="absolute left-0 -bottom-1 h-px w-0 bg-gradient-to-r from-brand-blue to-purple-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Desktop Right Section */}
            <div className="hidden md:flex items-center gap-3 ml-8">

              {/* Theme Icon */}
              <ThemeToggle />

              {/* Login / Profile */}
              {!isLoggedIn ? (
                <button
                  onClick={onLogin}
                  className="px-4 py-2 text-gray-300 font-medium hover:text-brand-blue transition"
                >
                  Login
                </button>
              ) : (
                <ProfileMenu
                  user={user}
                  onLogout={onLogout}
                />
              )}

            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition text-white"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <span className="text-2xl">
                  ✕
                </span>
              ) : (
                <span className="text-2xl">
                  ☰
                </span>
              )}
            </button>

          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/10">

              <div className="flex flex-col gap-2">

                {NAV_LINKS.slice(0, 3).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-brand-blue"
                  >
                    {link.label}
                  </a>
                ))}

                {/* Theme Toggle */}
                <div className="px-4 py-2">
                  <ThemeToggle />
                </div>

                {/* Login / Register */}
                {!isLoggedIn ? (
                  <>
                    {/* Login */}
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        onLogin();
                      }}
                      className="mt-2 px-4 py-3 text-left rounded-lg text-gray-300 hover:bg-white/5"
                    >
                      Login
                    </button>

                    {/* Get Started */}
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        onRegister();
                      }}
                      className="px-4 py-3 bg-brand-blue text-white rounded-lg font-semibold"
                    >
                      Get Started
                    </button>
                  </>
                ) : (
                  <div className="mt-2">
                    <ProfileMenu
                      user={user}
                      onLogout={onLogout}
                    />
                  </div>
                )}

              </div>
            </div>
          )}

        </div>
      </nav>
    </div>
  );
};

export default Navbar;
