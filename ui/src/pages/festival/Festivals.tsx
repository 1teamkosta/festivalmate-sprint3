import { PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import FestivalCard from "../../components/common/FestivalCard";
import RoundButton from "../../components/common/RoundButton";
import SearchField from "../../components/common/SearchField";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import { festivals } from "../../utils/festivalData";
import "../userPage.css";
import "./festivals.css";

function Festivals() {
  const festivalCards = [];

  for (let i = 0; i < festivals.length; i++) {
    const festival = festivals[i];
    festivalCards.push(
      <Link key={festival.festivalNumber} to="/user/festivalDetail">
        <FestivalCard {...festival} />
      </Link>
    );
  }

  return (
    <>
      <Header />
      <main className="user-page festivals-page">
        <div className="festivals-heading">
          <h1>축제 조회</h1>
          <div className="festivals-sort">
            <select>
              <option>종료일순</option>
              <option>찜 많은순</option>
            </select>
            <HugeiconsIcon icon={PlayIcon} size={14} />
          </div>
          <Link to="/user/festivalsFilter">필터</Link>
        </div>
        <SearchField searchStyle="outlined" />
        <div className="festivals-list">
          {festivalCards}
        </div>
        <div className="festivals-up">
          <RoundButton buttonStyle="up" />
        </div>
      </main>
      <BottomNav />
    </>
  );
}

export default Festivals;
