import { Link, useNavigate } from "react-router";
import Button from "../common/Button";
import "./layout.css";

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

function SideMenu(props: SideMenuProps) {
  const navigate = useNavigate();
  const isLogin = Boolean(sessionStorage.__au__); // 토큰이 있으면 로그인 상태

  function handleLogin() {
    props.onClose();
    navigate("/login");
  }

  function handleLogout() {
    sessionStorage.removeItem("__au__");
    props.onClose();
    navigate("/login", { replace: true });
  }

  return (
    <div className="side-menu-screen" hidden={!props.open}>
      <button type="button" className="side-menu-back" onClick={props.onClose} />
      <nav className="side-menu">
        <ul>
          <li>
            <Link to="/notices">
              <button type="button" className="side-menu-item">공지사항</button>
            </Link>
          </li>
          <li>
            <Link to="/">
              <button type="button" className="side-menu-item">축제 조회</button>
            </Link>
          </li>
          <li>
            <Link to="/user/myClubs">
              <button type="button" className="side-menu-item">내 모임조회</button>
            </Link>
          </li>
          <li>
            <Link to="/user/mypage">
              <button type="button" className="side-menu-item">마이페이지</button>
            </Link>
          </li>
        </ul>
        <div className="side-menu-logout">
          {isLogin ? (
            <Button buttonStyle="outline" onClick={handleLogout}>로그아웃</Button>
          ) : (
            <Button buttonStyle="outline" onClick={handleLogin}>로그인</Button>
          )}
        </div>
      </nav>
    </div>
  );
}

export default SideMenu;
