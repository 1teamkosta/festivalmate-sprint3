import { Link } from "react-router";
import { Add01Icon, ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import ClubCard from "../../components/common/ClubCard";
import SearchField from "../../components/common/SearchField";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { useGoBack } from "../../hooks/useGoBack";
import { useEffect, useState } from "react";
import { getMyClubs } from "../../utils/clubApi";
import type { MyClubs, ClubPurpose, MyClubQuery } from "../../types/club";
import ClubTabs from "./ClubsTabs";
import type { ClubsProps } from "../../types/club";

import "./clubs.css";

function Clubs(props: ClubsProps) {
  const goBack = useGoBack("/festivalDetail");

  // const [clubs, setClubs] = useState<myClubs[]>([]);
  // const [purpose, setPurpose] = useState<ClubPurpose>("음식메이트");
  // const [keyword, setKeyword] = useState("");
  // const [page, setPage] = useState(1);
  // const accountNumber = 25; // 테스트용 변경필요
  
// useEffect(() => {
//   if (!props.myClubs) return;
//    const params: myClubQuery = { accountNumber, purpose, page }; // ★ 추가
//     if (keyword) { // ★ 추가
//       params.keyword = keyword;
//     }

//   getMyClubs(params)
//     .then((data) => {
//       console.log("내 모임 응답:", data);
//       setClubs(data.list); // data -> data.list 로 변경
//     })
//     .catch((err) => {
//       console.error("내 모임 조회 실패:", err);
//     });
// }, [props.myClubs, accountNumber, purpose, page, keyword]);


  const clubCards = [];

  for (let i = 0; i < props.clubs.length; i++) {
    const club = props.clubs[i];
    clubCards.push(
      <Link key={club.clubNumber} to={props.myClubs ? "/user/myClubDetail" : "/user/clubDetail"}>
        <ClubCard {...club} />
      </Link>
    );
  }

  return (
    <>
      <Header />
      <main className="user-page">
        <div className="page-heading">
          <h1>{props.myClubs ? "내 모임" : "모임찾기"}</h1>
          {!props.myClubs && (
            <button type="button" onClick={goBack}>
              <HugeiconsIcon icon={ArrowLeft02Icon} size={42} />
            </button>
          )}
        </div>
   <ClubTabs
          value={props.purpose}
          onChange={props.onPurposeChange}
        />
        {/* <div className="club-tabs">
          <button type="button">축제메이트</button>
          <button type="button" className="club-tab-active">음식메이트</button>
        </div> */}
        <SearchField
          key={props.purpose}
          placeholder="제목, 내용, 축제명 검색"
          onSearch={props.onSearch}
        />
        {props.myClubs && <p className="club-hint">모임종료 3일 이후 삭제됩니다</p>}
        <div className="clubs">
          {clubCards}
        </div>
        {!props.myClubs && (
          <Link className="round-button round-button-icon club-add" to="/user/clubsForm">
            <HugeiconsIcon icon={Add01Icon} size={36} strokeWidth={2.6} />
          </Link>
        )}
      </main>
      <BottomNav />
    </>
  );
}

export default Clubs;
