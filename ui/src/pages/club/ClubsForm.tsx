import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import TextField from "../../components/common/TextField";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { useGoBack } from "../../hooks/useGoBack";
import "./clubs.css";
import type { ClubPurpose, ClubsFormProps } from "../../types/club";

function ClubsForm(props:ClubsFormProps) {
  const goBack = useGoBack(props.edit ? "/user/myClubDetail" : "/festivalDetail");
  const club = props.initialData

  const countOptions = [];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const rawDate = String(formData.get("meetingDate") ?? "");
  if (!rawDate) {
    alert("모임일시를 선택해주세요.");
    return;
  }
  const meetingDate = rawDate.includes("T") ? rawDate : `${rawDate}T00:00:00+09:00`;

  props.onSubmit({
    festivalNumber: props.festivalNumber,
    purpose: String(formData.get("purpose") ?? "축제메이트") as ClubPurpose,
    clubName: String(formData.get("clubName") ?? ""),
    meetingDate,
    contents: String(formData.get("contents") ?? ""),
    maxCount: Number(formData.get("maxCount") ?? 1),
  });
};

  for (let count = 1; count <= 10; count++) {
    countOptions.push(<option key={count} value={count}>{count}명</option>);
  }

  return (
    <>
      <Header />
      <main className="user-page">
        <div className="page-heading">
          <h1>{props.edit ? "모임수정" : "모임생성"}</h1>
          <button type="button" onClick={goBack}>
            <HugeiconsIcon icon={Cancel01Icon} size={32} />
          </button>
        </div>

        <form className="club-form" onSubmit={handleSubmit}>
          <label>축제<input readOnly value={props.festivalName ?? ""} /></label>
          <fieldset>
            <legend>모임목적</legend>
            <label><input type="radio" name="purpose" value="축제메이트" defaultChecked={club?.purpose !== "음식메이트"} />축제메이트</label>
            <label><input type="radio" name="purpose" value="음식메이트" defaultChecked={club?.purpose === "음식메이트"} />음식메이트</label>
          </fieldset>

          <TextField label="모임이름" name="clubName" inputStyle="outline" value={club?.clubName} />
          <label>모임일시<input type="date" name="meetingDate" defaultValue={club?.meetingDate?.slice(0, 10).replaceAll(".", "-")} /></label>
          <label>내용<textarea name="contents" defaultValue={club?.contents ?? ""} /></label>
          <label>참여 인원
            <select name="maxCount" defaultValue={club?.maxCount ?? 1}>
              {countOptions}
            </select>
          </label>

          {/* [수정] 기존 button / Link 제거하고 submit 버튼 하나로 변경 */}
          <button type="submit" className="button button-primary button-rounded">
            {props.edit ? "수정 완료" : "모임 생성"}
          </button>
        </form>
      </main>
      <BottomNav />
    </>
  );
}

export default ClubsForm;