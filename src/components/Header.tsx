import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { menu } from "../data";
export const Header = () => {
  const root = document.documentElement.classList;
  const [dark, setDark] = useState(root.contains("dark"));
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a href="#top" className="brand flex items-center gap-3">
          <img src="/mark.svg" width="43" height="43" alt="" />
          Subhasish Bose
        </a>
        <nav className={open ? "open" : ""}>
          {menu.map((n) => (
            <a key={n} href={"#" + n}>
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            aria-label={dark ? "Light theme" : "Dark theme"}
            onClick={() => {
              setDark(!dark);
              root.toggle("dark", !dark);
              try {
                localStorage.theme = dark ? "light" : "dark";
              } catch {}
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="contact" href="#Contact">
            Contact <ArrowUpRight size={18} />
          </a>
          <button
            className="lg:hidden"
            aria-label="Navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
