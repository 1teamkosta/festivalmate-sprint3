import { Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRef, useState } from "react";
import logo from "../../assets/logo.svg";
import SideMenu from "./SideMenu";
import "./layout.css";
import { Link } from "react-router";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <div className="header-area" onKeyDown={event => {
      if (event.key === "Escape" && menuOpen) closeMenu();
    }}>
      <header className="header">
        <Link to='/user/'>
          <span className="header-logo">
            <img src={logo} alt="" />
            축제메이트
          </span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="header-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <HugeiconsIcon icon={Menu01Icon} size={42} strokeWidth={1.7} />
        </button>
      </header>
      <SideMenu open={menuOpen} onClose={closeMenu} />
    </div>
  );
}

export default Header;
