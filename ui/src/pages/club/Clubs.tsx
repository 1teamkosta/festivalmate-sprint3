import { Link } from "react-router";
import { Add01Icon, ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import ClubCard from "../../components/common/ClubCard";
import SearchField from "../../components/common/SearchField";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { useGoBack } from "../../hooks/useGoBack";
import { clubs } from "../../sampleData/clubData";
import "./clubs.css";

function Clubs(props: { myClubs?: boolean }) {
  const goBack = useGoBack("/user/festivalDetail");
  const clubCards = [];

  for (let i = 0; i < clubs.length; i++) {
    const club = clubs[i];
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
        <div className="club-tabs">
          <button type="button">축제메이트</button>
          <button type="button" className="club-tab-active">음식메이트</button>
        </div>
        <SearchField />
        {props.myClubs && <p className="club-hint">모임종료 이후 삭제됩니다</p>}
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
