import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import NoticeCard from "../../components/common/NoticeCard";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import "./notices.css";
import {getNotices, type NoticeList} from "./noticeData.ts";

function Notices() {
    const [notices, setNotices] = useState<NoticeList[]>([]);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const loader = useRef<HTMLDivElement>(null);

    // page가 바뀔 때마다 서버에서 조회 (처음 진입 + 스크롤)
    useEffect(() => {
        getNotices(page)
            .then((response) => {
                setNotices((prev) => [...prev, ...response.data.content]);
                setHasMore(!response.data.last);
            })
            .catch((error) => console.error("공지사항 조회 실패", error));
    }, [page]);

    // 목록 맨 아래 요소가 화면에 보이면 다음 페이지 요청
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && hasMore) setPage((p) => p + 1);
        });
        if (loader.current) observer.observe(loader.current);
        return () => observer.disconnect();
    }, [hasMore]);

    const noticeCards = [];

    for (let i = 0; i < notices.length; i++) {
        const notice = notices[i];
        noticeCards.push(
            <Link key={notice.noticeNumber} to={`/user/notices/${notice.noticeNumber}`}>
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
                    <div ref={loader} />
                </div>
            </main>
            <BottomNav />
        </>
    );
}

export default Notices;