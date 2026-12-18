import { Link } from "react-router";
import Button from "../common/Button";
import "./layout.css";

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

function SideMenu(props: SideMenuProps) {
  return (
    <div className="side-menu-screen" hidden={!props.open}>
      <button type="button" className="side-menu-back" onClick={props.onClose} />
      <nav className="side-menu">
        <ul>
          <li>
            <Link to="/user/notices">
              <button type="button" className="side-menu-item">공지사항</button>
            </Link>
          </li>
          <li>
            <Link to="/user/">
              <button type="button" className="side-menu-item">축제 조회</button>
            </Link>
          </li>
          <li>
            <Link to="/user/myClubs">
              <button type="button" className="side-menu-item">내 모임조회</button>
            </Link>
          </li>
          <li>
            <Link to="/user/notices">
              <button type="button" className="side-menu-item">마이페이지</button>
            </Link>
          </li>
        </ul>
        <div className="side-menu-logout">
          <Button buttonStyle="outline">로그아웃</Button>
        </div>
      </nav>
    </div>
  );
}

export default SideMenu;
