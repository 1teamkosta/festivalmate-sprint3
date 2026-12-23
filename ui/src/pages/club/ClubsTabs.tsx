import type { ClubPurpose } from "../../types/club";

function ClubTabs({ value, onChange }: { value: ClubPurpose; onChange: (purpose: ClubPurpose) => void }) {
  const isFestival = value === "축제메이트";

  return (
    <div className="club-tabs">
      <button type="button" className={isFestival ? "club-tab-active" : ""} onClick={() => onChange("축제메이트")}>축제메이트</button>
      <button type="button" className={!isFestival ? "club-tab-active" : ""} onClick={() => onChange("음식메이트")}>음식메이트</button>
    </div>
  );
}

export default ClubTabs;
