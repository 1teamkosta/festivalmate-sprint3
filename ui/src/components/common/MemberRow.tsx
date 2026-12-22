import { LogoutSquare02Icon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import defaultProfile from "../../assets/defaultProfileIMG.svg";
import type { Account } from "../../types/account";
import type { Attendee } from "../../types/attendee";
import "./common.css";

interface MemberRowProps extends Account {
  attendee?: Attendee;
  showLikes?: boolean;
  showOwnerActions?: boolean;
  onLike?: () => void;
  onDislike?: () => void;
  onKick?: () => void;
  onTransfer?: () => void;
}

const attendeeRoles: Record<number, string> = { 0: "개설자", 1: "참여자" };

function MemberRow(props: MemberRowProps) {
  const nickname = props.nickname ?? "닉네임 없음";
  const popularity = props.popularity ?? "—";
  const attendeeRole = props.attendee?.attendeeRole;
  const roleName = attendeeRole === undefined ? "—" : attendeeRoles[attendeeRole] ?? "—";

  return (
    <div className="member-row">
      <div className="member-info">
        <img src={defaultProfile} alt="" />
        <span className="member-name">{nickname}</span>
        <span className="member-role">{roleName}</span>
        <span className="member-popularity">{popularity}</span>
      </div>
      {(props.showLikes || props.showOwnerActions) && (
        <div className="member-actions">
          {props.showLikes && (
            <>
              <button type="button" className="member-like">
                <HugeiconsIcon icon={PlayIcon} size={22} />
              </button>
              <button type="button" className="member-dislike">
                <HugeiconsIcon icon={PlayIcon} size={22} />
              </button>
            </>
          )}
          {props.showOwnerActions && (
            <>
              <button type="button" className="member-remove">
                <HugeiconsIcon icon={LogoutSquare02Icon} size={20} />
              </button>
              <button type="button" className="member-transfer">위임</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default MemberRow;
