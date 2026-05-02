import { NavLink } from "react-router-dom";
import { Icon } from "./Icon";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/configurations", label: "Configurations" },
  { to: "/wordlist", label: "Wordlist" },
  { to: "/orders", label: "Orders" },
  { to: "/documentation", label: "Documentation" },
];

export const TopNav = () => {
  return (
    <header className="bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 h-16 w-full max-w-container mx-auto">
        <div className="flex items-center gap-8 h-full">
          <span className="text-xl font-extrabold tracking-tight text-on-surface">Osender</span>
          <nav className="hidden md:flex items-center gap-6 h-full">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `h-full flex items-center text-label-md font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-secondary border-b-2 border-secondary pt-0.5"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
            <Icon name="notifications" />
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
            <Icon name="help_outline" />
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
            <Icon name="settings" />
          </button>
          <div className="h-8 w-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant ml-2 flex items-center justify-center">
            <Icon name="person" className="text-on-surface-variant" />
          </div>
        </div>
      </div>
    </header>
  );
};
