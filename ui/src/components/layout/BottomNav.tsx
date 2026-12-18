import { Home03Icon, UserCircleIcon, UserGroup02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./layout.css";
import { Link } from "react-router";

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-buttons">
        <Link to="myClubs">
          <HugeiconsIcon icon={UserGroup02Icon} size={44} />
        </Link>
        <Link to="/">
          <HugeiconsIcon icon={Home03Icon} size={44} />
        </Link>
        <Link to="mypage">
          <HugeiconsIcon icon={UserCircleIcon} size={44} />
        </Link>

      </div>
    </nav>
  );
}

export default BottomNav;
