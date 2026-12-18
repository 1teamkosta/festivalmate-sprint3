import { Home03Icon, UserCircleIcon, UserGroup02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./layout.css";
import { Link, useMatch } from "react-router";

function BottomNav() {
  const clubsActive = useMatch("/user/myClubs");
  const homeActive = useMatch("/user");
  const myPageActive = useMatch("/user/mypage");

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-buttons">
        <Link to='/user/myClubs' className={clubsActive ? "bottom-nav-active" : undefined}>
          <HugeiconsIcon icon={UserGroup02Icon} size={44} />
        </Link>
        <Link to="/user/" className={homeActive ? "bottom-nav-active" : undefined}>
          <HugeiconsIcon icon={Home03Icon} size={44} />
        </Link>
        <Link to='/user/mypage' className={myPageActive ? "bottom-nav-active" : undefined}>
          <HugeiconsIcon icon={UserCircleIcon} size={44} />
        </Link>

      </div>
    </nav>
  );
}

export default BottomNav;
