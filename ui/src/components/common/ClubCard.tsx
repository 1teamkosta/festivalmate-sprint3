import { UserIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Club } from "../../types/club";
import "./common.css";

function ClubCard(club: Club) {
  const curCount = club.curCount ?? "—";
  const maxCount = club.maxCount ?? "—";

  return (
    <div className="list-card">
      <h3>{club.clubName ?? "모임 이름 없음"}</h3>
      <div className="list-card-footer">
        <p className="list-card-date">{club.meetingDate ?? "—"}</p>
        <span className="list-card-count">
          <HugeiconsIcon icon={UserIcon} size={19} />
          {curCount}/{maxCount}
        </span>
      </div>
    </div>
  );
}

export default ClubCard;
