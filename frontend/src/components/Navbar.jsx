import { NavLink } from "react-router";

function Navbar() {
  const navLinkClass = ({ isActive }) => `text-sm transition-colors ${isActive ? "text-stone-900 font-medium" : "text-stone-500 hover:text-stone-900"}`;

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200 bg-[#fafaf9]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <NavLink to="/" className="text-lg font-semibold tracking-tight text-stone-900">
          NL2SQL
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Playground
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
