import { Home03Icon, UserCircleIcon, UserGroup02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./layout.css";

export type BottomPage = "clubs" | "festivals" | "myPage";

interface BottomNavProps {
  activePage: BottomPage;
  onPageChange: (page: BottomPage) => void;
}

const pages = [
  { name: "clubs", icon: UserGroup02Icon },
  { name: "festivals", icon: Home03Icon },
  { name: "myPage", icon: UserCircleIcon },
] as const;

function BottomNav(props: BottomNavProps) {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-buttons">
        {pages.map(page => (
          <button
            key={page.name}
            type="button"
            className={page.name === props.activePage ? "bottom-nav-active" : undefined}
            onClick={() => props.onPageChange(page.name)}
          >
            <HugeiconsIcon icon={page.icon} size={44} />
          </button>
        ))}
      </div>
    </nav>
  );
}

export default BottomNav;
