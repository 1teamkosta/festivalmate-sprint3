import type { Festival } from "../../types/festival";
import "./common.css";

function FestivalCard(festival: Festival) {
  const period = festival.startDate && festival.endDate
    ? festival.startDate + "~" + festival.endDate
    : festival.startDate ?? festival.endDate;

  return (
    <article className="festival-card">
      <div className="festival-poster" >
        {festival.imageUrl && <img src={festival.imageUrl} alt={festival.festivalName} />}
        <span
          className="festival-tag" style={{ backgroundColor: festival.color ?? undefined }}
        >{festival.mainTag}</span>
      </div>
      
      <h3>{festival.festivalName ?? "축제 이름 없음"}</h3>
      <p>{period}</p>
      <p>{festival.address}</p>
    </article>
  );
}

export default FestivalCard;
