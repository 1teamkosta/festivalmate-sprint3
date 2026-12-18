import { Link } from "react-router";
import NoticeCard from "../../components/common/NoticeCard";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { notices } from "./noticeData";
import "./notices.css";

function Notices() {
  return (
    <>
      <Header />
      <main className="notices-page">
        <h1>공지사항</h1>
        <div className="notices-list">
          {notices.map(notice => (
            <Link
              key={notice.noticeNumber}
              to={`/user/noticesDetail?noticeNumber=${notice.noticeNumber}`}
            >
              <NoticeCard {...notice} />
            </Link>
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  );
}

export default Notices;
