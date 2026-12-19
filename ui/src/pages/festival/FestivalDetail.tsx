import { Cancel01Icon, FavouriteIcon, ThumbsDownEllipseIcon, ThumbsUpEllipseIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import { festivals, relatedTags } from "../../sampleData/festivalData";
import "../../components/common/common.css";
import "./festivalDetail.css";

function FestivalDetail() {
  const goBack = useGoBack("/user/");
  const festival = festivals[0];

  const tagChips = [];

  for (let i = 0; i < relatedTags.length; i++) {
    const tag = relatedTags[i];
    tagChips.push(
      <span key={tag.tagNumber} className="festival-chip" style={{ backgroundColor: tag.color }}>
        {tag.tagName}
      </span>
    );
  }

  return (
    <>
      <Header />
      <main className="festival-detail">
        <div className="festival-detail-heading">
          <h1>축제 상세</h1>
          <button type="button" onClick={goBack}>
            <HugeiconsIcon icon={Cancel01Icon} size={32} strokeWidth={2} />
          </button>
        </div>

        <article className="festival-detail-card">
          <div className="festival-summary">
            <div className="festival-poster">
              {festival.imageUrl && <img src={festival.imageUrl} alt={festival.festivalName} />}
            </div>
            <div className="festival-info">
              <div className="festival-reactions">
                <button type="button"><HugeiconsIcon icon={FavouriteIcon} size={28} /></button>
                <button type="button"><HugeiconsIcon icon={ThumbsUpEllipseIcon} size={28} /></button>
                <button type="button"><HugeiconsIcon icon={ThumbsDownEllipseIcon} size={28} /></button>
              </div>
              <h2>{festival.festivalName}</h2>
              <p>대표 축제장르</p>
              <span className="festival-chip" style={{ backgroundColor: festival.color }}>
                {festival.tagName}
              </span>
            </div>
          </div>

          <dl className="festival-details">
            <dt>관련 태그</dt>
            <dd>
              {tagChips}
            </dd>
            <dt>일정</dt>
            <dd>{festival.startDate}~{festival.endDate}</dd>
            <dt>진행상황</dt>
            <dd>{festival.progressStatus}</dd>
            <dt>장소</dt>
            <dd>{festival.address}</dd>
          </dl>

          <section className="festival-description">
            <h3>축제 정보</h3>
            <p>{festival.contents}</p>
          </section>

          <div className="festival-links">
            <Link className="button button-outline" to="/user/clubsForm">모임 개설</Link>
            <Link className="button button-outline" to="/user/findClubs">모임 찾기</Link>
          </div>
        </article>
      </main>
      <BottomNav />
    </>
  );
}

export default FestivalDetail;
