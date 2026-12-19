import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import { notices } from "../../sampleData/noticeData";
import "./notices.css";
import "./noticesDetail.css";

function NoticesDetail() {
  const goBack = useGoBack("/user/notices");
  const notice = notices[0];

  return (
    <>
      <Header />
      <main className="notices-page">
        <div className="notice-detail-heading">
          <h1>공지사항 상세</h1>
          <button type="button" onClick={goBack}>
            <HugeiconsIcon icon={Cancel01Icon} size={32} strokeWidth={2} />
          </button>
        </div>
        <article className="notice-detail">
          <header>
            <h2>{notice.title}</h2>
            <p>{notice.inDate}</p>
          </header>
          <p className="notice-content">{notice.contents}</p>
        </article>
      </main>
      <BottomNav />
    </>
  );
}

export default NoticesDetail;
