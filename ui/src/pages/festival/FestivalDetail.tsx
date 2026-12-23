import { Cancel01Icon, FavouriteIcon, ThumbsDownEllipseIcon, ThumbsUpEllipseIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link, useLocation } from "react-router";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import "../../components/common/common.css";
import "./festivalDetail.css";
import { useEffect, useState } from "react";
import type { Festival } from "../../types/festival";
import axios from "axios";
import { axiosApi } from "../../utils/axiosApi";


function FestivalDetail() {
  const goBack = useGoBack("/user/");
  const [festival, setFetival] = useState<Festival>();
  const tagChips = [];
  const [isLike, setIsLike] = useState(0);
  const [review, setReview] = useState(0);
  const relatedTags = festival?.addTag ?? [];
  const location = useLocation();
  const festivalNumber = location.state?.festivalNumber;

  axios.defaults.withCredentials = true;


  useEffect(() =>{
    axios.get(`http://192.168.0.46:8881/festival/${festivalNumber}`)
    .then(response =>{
      setFetival(response.data);
      setIsLike(response.data.festivalLike);
      setReview(response.data.festivalReview);
    })
    .catch(error =>{
      console.error("연결 실패", error);
    })
  },[]);

  if (!festival) {
  return <div>축제 정보를 불러오는 중입니다.</div>;
}


  for (let i = 0; i < relatedTags.length; i++) {
    const tag = relatedTags[i];
    tagChips.push(
      <span key={tag.tagNumber} className="festival-chip" style={{ backgroundColor: tag.color }}>
        {tag.tagName}
      </span>
    );
  }

  const isLikeHandling = () =>{
    if (isLike) {
      axiosApi.delete(`http://192.168.0.46:8881/user/festival/${festivalNumber}/like`,{
        
      });
      setIsLike(0);
    } else {
      axiosApi.post(`http://192.168.0.46:8881/user/festival/${festivalNumber}/like`);
      setIsLike(1);
    }
  }
  const reviewHandling = async (rating: number) =>{
  if(review === rating){
    axiosApi.delete(`http://192.168.0.46:8881/user/festival/${festivalNumber}/review`)
    setReview(2);
  }else if (review != 2) {
    rating === 1? 0 : 1;
    axiosApi.delete(`http://192.168.0.46:8881/user/festival/${festivalNumber}/review`);
    axiosApi.post(`http://192.168.0.46:8881/user/festival/${festivalNumber}/review?review=${rating}`);
    setReview(rating);
  } else {
    axiosApi.post(`http://192.168.0.46:8881/user/festival/${festivalNumber}/review?review=${rating}`);
    setReview(rating);
  }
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
                <button type="button" onClick={isLikeHandling}><HugeiconsIcon icon={FavouriteIcon} size={28} color={isLike ? "#FF0000" : "#000000"} fill={isLike ? "#FF0000" : "none"}/></button>
                <button type="button" onClick={() => reviewHandling(1)} ><HugeiconsIcon icon={ThumbsUpEllipseIcon} size={28} color={review === 1 ? "#008cff" : "#000000"} /></button>
                <button type="button" onClick={() => reviewHandling(0)}><HugeiconsIcon icon={ThumbsDownEllipseIcon} size={28} color={review === 0 ? "#FF0000" : "#000000"}/></button>
              </div>
              <h2>{festival.festivalName}</h2>
              <p>대표 축제장르</p>
              <span className="festival-chip" style={{ backgroundColor: festival.color }}>
                {festival.mainTag}
              </span>
            </div>
          </div>

          <dl className="festival-details">
            <dt>관련 태그</dt>
            <dd>
              {tagChips}
            </dd>
            <dt>일정</dt>
            <dd>{festival.startDate?.slice(0, 10)}~{festival.endDate?.slice(0, 10)}</dd>
            <dt>진행상황</dt>
            <dd>{festival.progressStatus === 0 ? "종료" : festival.progressStatus === 1 ? "진행중" : festival.progressStatus === 2 ? "예정" : ""}</dd>
            <dt>장소</dt>
            <dd>{festival.address}</dd>
          </dl>

          <section className="festival-description">
            <h3>축제 정보</h3>
            <p>{festival.contents}</p>
          </section>

          <div className="festival-links">
            <Link className="button button-outline" to="/user/clubsForm"  state={{ festivalNumber: festival.festivalNumber, festivalName: festival.festivalName }}>모임 개설</Link>
            <Link className="button button-outline" to="/user/findClubs" state={{ festivalNumber: festival.festivalNumber}}>모임 찾기</Link>
          </div>
        </article>
      </main>
      <BottomNav />
    </>
  );
}

export default FestivalDetail;
