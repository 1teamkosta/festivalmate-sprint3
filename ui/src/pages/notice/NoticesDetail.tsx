import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link, useSearchParams } from "react-router";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { notices } from "./noticeData";
import "./notices.css";
import "./noticesDetail.css";

function NoticesDetail() {
  const [params] = useSearchParams();
  const noticeNumber = Number(params.get("noticeNumber"));
  const notice = notices.find(item => item.noticeNumber === noticeNumber);

  return (
    <>
      <Header />
      <main className="notices-page">
        <div className="notice-detail-heading">
          <h1>공지사항 상세</h1>
          <Link to="/user/notices">
            <HugeiconsIcon icon={Cancel01Icon} size={32} strokeWidth={2} />
          </Link>
        </div>
        {notice ? (
          <article className="notice-detail">
            <header>
              <h2>{notice.title}</h2>
              <p>{notice.inDate}</p>
            </header>
            <p className="notice-content">{notice.contents}</p>
          </article>
        ) : (
          <p>공지사항을 찾을 수 없습니다.</p>
        )}
      </main>
      <BottomNav />
    </>
  );
}

export default NoticesDetail;
