import type { Notice } from "../../types/notice";
import "./common.css";

function NoticeCard(props: Notice) {
  return (
    <div className="list-card">
      <h3>{props.title ?? "제목 없음"}</h3>
      <p className="list-card-date">{props.inDate ?? "—"}</p>
    </div>
  );
}

export default NoticeCard;
