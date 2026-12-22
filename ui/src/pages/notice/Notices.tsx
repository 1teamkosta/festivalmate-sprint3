import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import NoticeCard from "../../components/common/NoticeCard";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import "./notices.css";
import { type Notice } from "../../types/notice";
import { getNotices } from "../../utils/noticeApi";

function Notices() {
    const [notices, setNotices] = useState<Notice[]>([]);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const loader = useRef<HTMLDivElement>(null);

    useEffect(() => {
        getNotices(page)
            .then(data => {
                setNotices((prev) => {
                    const exists = new Set(prev.map((notice) => notice.noticeNumber));
                    const clean = data.content.filter((notice) => !exists.has(notice.noticeNumber));
                    return [...prev, ...clean]
                });
                setHasMore(!data.last);
            })
            .catch(error => console.error("공지사항 조회 실패", error));
    }, [page]);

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
            <Link key={notice.noticeNumber} to={`/notices/${notice.noticeNumber}`}>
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