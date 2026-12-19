import { Link } from "react-router";
import NoticeCard from "../../components/common/NoticeCard";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { notices } from "../../sampleData/noticeData";
import "./notices.css";

function Notices() {
  const noticeCards = [];

  for (let i = 0; i < notices.length; i++) {
    const notice = notices[i];
    noticeCards.push(
      <Link key={notice.noticeNumber} to="/user/noticesDetail">
        <NoticeCard {...notice} />
      </Link>
    );
  }

  return (
    <>
      <Header />
      <main className="notices-page">
        <h1>공지사항</h1>
        <div className="notices-list">
          {noticeCards}
        </div>
      </main>
      <BottomNav />
    </>
  );
}

export default Notices;
