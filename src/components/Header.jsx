import { Link, NavLink } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../app/ThemeContext";
import logo from "../assets/logo.png";

const links = [
  { to: "/", label: "მთავარი" },
  { to: "/partners", label: "პარტნიორები" },
  { to: "/gallery", label: "გალერეა" },
  { to: "/contact", label: "კონტაქტი" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const headerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container nav-wrap">
        <Link to="/" className="brand" aria-label="HexTech მთავარი გვერდი" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">
            <img src={logo} alt="HexTech ლოგო" className="brand-logo" />
          </span>
          <span>Hex<span>Tech</span></span>
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "მენიუს დახურვა" : "მენიუს გახსნა"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "ღია თემაზე გადართვა" : "მუქ თემაზე გადართვა"}
            title={theme === "dark" ? "ღია თემა" : "მუქი თემა"}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === "dark" ? "ღია თემა" : "მუქი თემა"}</span>
          </button>
          <Link to="/partners" className="button button-small nav-cta" onClick={() => setMenuOpen(false)}>
            გახდი პარტნიორი
          </Link>
        </nav>
      </div>
    </header>
  );
}
