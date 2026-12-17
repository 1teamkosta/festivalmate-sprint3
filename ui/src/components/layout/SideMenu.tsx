import Button from "../common/Button";
import "./layout.css";

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = ["공지사항", "축제 조회", "내 모임 조회", "마이페이지"];

function SideMenu(props: SideMenuProps) {
  return (
    <div className="side-menu-screen" hidden={!props.open}>
      <button
        type="button"
        className="side-menu-back"
        tabIndex={-1}
        title="사이드 메뉴 닫기"
        onClick={props.onClose}
      />
      <nav className="side-menu">
        <ul>
          {menuItems.map(item => (
            <li key={item}><button type="button" className="side-menu-item">{item}</button></li>
          ))}
        </ul>
        <div className="side-menu-logout">
          <Button buttonStyle="outline">로그아웃</Button>
        </div>
      </nav>
    </div>
  );
}

export default SideMenu;
