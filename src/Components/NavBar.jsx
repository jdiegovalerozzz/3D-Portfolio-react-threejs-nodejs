import { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";

import { navLinks } from "../constants";

const NavBar = () => {
  
  const [scrolled, setScrolled] = useState(false);
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    
    const handleScroll = () => {
   
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };


    window.addEventListener("scroll", handleScroll);

  
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <a href="#hero" className="logo">
          Juan Valero
        </a>

        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a href={link}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button onClick={handleLogout} className=" cursor-pointer contact-btn group">
          <div className="inner">
            <span>Log Out</span>
          </div>
        </button>
      </div>
    </header>
  );
}

export default NavBar;