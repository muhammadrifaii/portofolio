import { useState, useEffect } from "react";

const Navbar = ({ hidden = false }) => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => setActive(window.scrollY > 150);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (hidden) return null;

  return (
    <nav className="navbar relative z-50 py-6 md:py-7 flex items-center justify-between">
      {/* Logo */}
      <div className="logo">
        <a
          href="#home"
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight hover:opacity-90 transition-opacity"
        >
          Portofolio
        </a>
      </div>

      {/* Menu */}
      <ul
        className={`flex items-center sm:gap-8 md:gap-10 gap-3
          md:static fixed left-1/2 -translate-x-1/2 md:translate-x-0
          md:opacity-100 md:pointer-events-auto
          max-w-[calc(100vw-1.5rem)]
          bg-zinc-900/80 backdrop-blur-md border border-white/10 md:border-none
          md:bg-transparent md:backdrop-blur-none
          px-4 sm:px-5 py-3 md:p-0 rounded-b-2xl md:rounded-none shadow-lg md:shadow-none
          transition-all duration-300 md:transition-none
          ${active ? "top-0 opacity-100 pointer-events-auto" : "-top-16 opacity-0 pointer-events-none"}`}
      >
        <li>
          <a href="#home" className="text-xs sm:text-base md:text-lg font-medium text-zinc-200 hover:text-white transition-colors">
            Home
          </a>
        </li>
        <li>
          <a href="#about" className="text-xs sm:text-base md:text-lg font-medium text-zinc-200 hover:text-white transition-colors">
            About
          </a>
        </li>
        <li>
          <a href="#journey" className="text-xs sm:text-base md:text-lg font-medium text-zinc-200 hover:text-white transition-colors">
            Journey
          </a>
        </li>
        <li>
          <a href="#project" className="text-xs sm:text-base md:text-lg font-medium text-zinc-200 hover:text-white transition-colors">
            Project
          </a>
        </li>
        <li>
          <a href="#contact" className="text-xs sm:text-base md:text-lg font-medium text-zinc-200 hover:text-white transition-colors">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
