import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import "./notices.css";
import "./noticesDetail.css";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { type Notice } from "../../types/notice";
import { getNotice } from "../../utils/noticeApi";

function NoticesDetail() {
  const goBack = useGoBack("/notices");
  const { noticeNumber } = useParams<{ noticeNumber: string }>();
  const [notice, setNotice] = useState<Notice | null>(null);
  
  useEffect(() => {
  window.scrollTo(0, 0);
  }, [noticeNumber]);

  useEffect(() => {
    if (!noticeNumber) return;
    getNotice(Number(noticeNumber))
      .then(setNotice)
      .catch(error => console.error("공지사항 상세 조회 실패", error));
  }, [noticeNumber])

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
        {notice && (
          <article className="notice-detail">
            <header>
            <h2>{notice.title}</h2>
            <p>{notice.inDate}</p>
            </header>
            <p className="notice-content">{notice.contents}</p>
          </article>
        )}
      </main>
      <BottomNav />
    </>
  );
}

export default NoticesDetail;
