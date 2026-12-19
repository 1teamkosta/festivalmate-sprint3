import { ArrowRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import FestivalCard from "../../components/common/FestivalCard";
import { useGoBack } from "../../hooks/useGoBack";
import DragRow from "./DragRow";
import type { Festival } from "../../types/festival";
import "./myPage.css";

interface UserFestivalsProps {
  title: string;
  festivals: Festival[];
  moreTo?: string;
}

function UserFestivals(props: UserFestivalsProps) {
  const goBack = useGoBack("/user/mypage");
  const festivalCards = [];

  for (let i = 0; i < props.festivals.length; i++) {
    const festival = props.festivals[i];
    festivalCards.push(
      <Link key={festival.festivalNumber} to="/user/festivalDetail">
        <FestivalCard {...festival} />
      </Link>
    );
  }

  return (
    <section>
      {props.moreTo ? (
        <h2>
          <Link to={props.moreTo}>{props.title}<HugeiconsIcon icon={ArrowRight01Icon} size={24} /></Link>
        </h2>
      ) : (
        <div className="page-heading">
          <h1>{props.title}</h1>
          <button type="button" onClick={goBack}>
            <HugeiconsIcon icon={Cancel01Icon} size={32} strokeWidth={2} />
          </button>
        </div>
      )}
      {props.moreTo ? (
        <DragRow className="my-festival-row">{festivalCards}</DragRow>
      ) : (
        <div className="my-festival-grid">{festivalCards}</div>
      )}
    </section>
  );
}

export default UserFestivals;
