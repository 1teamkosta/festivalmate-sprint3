import { LogoutSquare02Icon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import defaultProfile from "../../assets/defaultProfileIMG.svg";
import type { ClubAttendee } from "../../types/ClubDetail";
import "./common.css";

interface MemberRowProps {
  attendee: ClubAttendee;
  showPopularity: boolean;
  showKick: boolean;
  showTransfer: boolean;
  onLike(accountNumber: number): void;
  onDislike(accountNumber: number): void;
  onKick(accountNumber: number): void;
  onTransfer(accountNumber: number): void;
}

const attendeeRoles: Record<number, string> = { 0: "개설자", 1: "참여자" };

function MemberRow(props: MemberRowProps) {
  const { accountNumber, nickname, popularity, attendeeRole, profileImage } = props.attendee;
  const roleName = attendeeRoles[attendeeRole] ?? "—";

  return (
    <div className="member-row">
      <div className="member-info">
        <img src={profileImage || defaultProfile} alt="" />
        <span className="member-name">{nickname ?? "닉네임 없음"}</span>
        <span className="member-role">{roleName}</span>
        <span className="member-popularity">{popularity ?? "—"}</span>
      </div>
      {(props.showPopularity || props.showKick || props.showTransfer) && (
        <div className="member-actions">
          {props.showPopularity && (
            <>
              <button type="button" className="member-like" onClick={() => props.onLike(accountNumber)}>
                <HugeiconsIcon icon={PlayIcon} size={22} />
              </button>
              <button type="button" className="member-dislike" onClick={() => props.onDislike(accountNumber)}>
                <HugeiconsIcon icon={PlayIcon} size={22} />
              </button>
            </>
          )}
          {props.showKick && (
            <button type="button" className="member-remove" onClick={() => props.onKick(accountNumber)}>
              <HugeiconsIcon icon={LogoutSquare02Icon} size={20} />
            </button>
          )}
          {props.showTransfer && (
            <button type="button" className="member-transfer" onClick={() => props.onTransfer(accountNumber)}>위임</button>
          )}
        </div>
      )}
    </div>
  );
}

export default MemberRow;
