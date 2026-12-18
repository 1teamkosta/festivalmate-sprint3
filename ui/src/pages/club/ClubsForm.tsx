import { Link } from "react-router";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import TextField from "../../components/common/TextField";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { clubs } from "../../utils/clubData";
import { festivals } from "../../utils/festivalData";
import "../userPage.css";
import "./clubs.css";

function ClubsForm(props: { edit?: boolean }) {
  const club = props.edit ? clubs[0] : undefined;
  const festival = festivals[0];

  const countOptions = [];

  for (let count = 1; count <= 10; count++) {
    countOptions.push(<option key={count} value={count}>{count}명</option>);
  }

  return (
    <>
      <Header />
      <main className="user-page">
        <div className="page-heading">
          <h1>{props.edit ? "모임수정" : "모임생성"}</h1>
          <Link to={props.edit ? "/user/myClubDetail" : "/user/festivalDetail"}><HugeiconsIcon icon={Cancel01Icon} size={32} /></Link>
        </div>
        <div className="club-form">
          <label>축제<input readOnly value={festival.festivalName ?? ""} /></label>
          <fieldset>
            <legend>모임목적</legend>
            <label><input type="radio" name="purpose" defaultChecked={club?.purpose !== "음식메이트"} />축제메이트</label>
            <label><input type="radio" name="purpose" defaultChecked={club?.purpose === "음식메이트"} />음식메이트</label>
          </fieldset>
          <TextField label="모임이름" inputStyle="outline" value={club?.clubName} />
          <label>모임일시<input type="date" defaultValue={club?.meetingDate?.replaceAll(".", "-")} /></label>
          <label>내용<textarea defaultValue={club?.contents ?? ""} /></label>
          <label>참여 인원
            <select defaultValue={club?.maxCount ?? 1}>
              {countOptions}
            </select>
          </label>
          <Link to="/user/myClubDetail" className="button button-primary button-rounded">
            {props.edit ? "수정 완료" : "모임 생성"}
          </Link>
        </div>
      </main>
      <BottomNav />
    </>
  );
}

export default ClubsForm;
