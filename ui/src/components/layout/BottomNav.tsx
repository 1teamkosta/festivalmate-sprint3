import { Home03Icon, UserCircleIcon, UserGroup02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./layout.css";

export type BottomPage = "clubs" | "festivals" | "myPage";

interface BottomNavProps {
  activePage: BottomPage;
  onPageChange: (page: BottomPage) => void;
}

const pages = [
  { name: "clubs", label: "내 모임 조회", icon: UserGroup02Icon },
  { name: "festivals", label: "축제 조회", icon: Home03Icon },
  { name: "myPage", label: "마이페이지", icon: UserCircleIcon },
] as const;

function BottomNav(props: BottomNavProps) {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-buttons">
        {pages.map(page => (
          <button
            key={page.name}
            type="button"
            title={page.label}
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
