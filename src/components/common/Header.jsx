import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from '/logo-vision.png';

const links = ["Projets", "Services", "À propos", "Blog"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkStyle = {
    textDecoration: "none",
    color: scrolled ? "var(--black, #000000)" : "var(--white, #ffffff)",
    transition: "color 0.3s ease",
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header
      style={{
        position: "fixed",
        inset: "0 0 auto 0",
        height: 68,
        zIndex: 50,
        background: scrolled ? "rgba(244,241,236,.94)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line, #e2e8f0)" : "none",
        transition: ".3s",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 2rem",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ ...linkStyle, fontSize: 22, fontWeight: 600 }}>
          <img src={logo} alt="VISION" style={{ height: 40, display: "block" }} />
        </Link>

        {/* Desktop menu */}
        <nav className="desktop-nav">
          {links.map((link) => (
            <Link
              key={link}
              to={`/${link.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-")}`}
              style={linkStyle}
            >
              {link}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Link to="/contact" className="desktop-nav btn-contact">
            Contact
          </Link>

          {/* Burger / Close Button for Mobile */}
          <button
            onClick={toggleMenu}
            className="mobile-btn btn-burger z-50"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={24} style={{ color: "var(--black, #000000)" }} />
            ) : (
              <Menu size={24} className={scrolled ? "text-black" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu ">
          {[...links, "Contact"].map((link) => (
            <Link
              key={link}
              to={`/${link.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-")}`}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: "none",
                color: "var(--black, #000000)",
                fontSize: "18px",
                fontWeight: "500",
                padding: "8px 0"
              }}
            >
              {link}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        .desktop-nav {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .btn-contact {
          background-color: var(--ink, #111111);
          color: white !important;
          padding: 10px 18px;
          border-radius: 4px;
          text-decoration: none;
          transition: background-color 0.3s;
        }
        
        .btn-contact:hover {
          background-color: var(--black, #000000);
        }

        .mobile-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }

        .mobile-menu {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 2rem;
          background: var(--paper, #f4f1ec);
          position: absolute;
          top: 0px;
          left: 0;
          right: 0;
          border-bottom: 1px solid var(--line, #e2e8f0);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        /* Utility classes for icon colors based on scroll */
        .text-white {
          color: white;
        }
        .text-black {
          color: black;
        }

        @media(max-width: 768px) {
          .desktop-nav {
            display: none;
          }

          .mobile-btn {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}