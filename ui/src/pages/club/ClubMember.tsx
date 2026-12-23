import MemberRow from "../../components/common/MemberRow";
import type { ClubDetail } from "../../types/ClubDetail";

interface ClubMembersProps {
  club: ClubDetail;
  myAccountNumber: number;
  myClub?: boolean;
  kickAttendee(accountNumber: number): Promise<void>;
  transferHost(accountNumber: number): Promise<void>;
  updatePopularity(accountNumber: number, point: 1 | -1): Promise<void>;
}

function ClubMembers(props: ClubMembersProps) {
  async function handleKick(accountNumber: number) {
    if (!confirm("이 참여자를 강퇴 시킬까요?")) return;
    try {
      await props.kickAttendee(accountNumber);
    } catch {
      alert("참여자를 강퇴하지 못했어요.");
    }
  }

  async function handleTransfer(accountNumber: number) {
    if (!confirm("모임장을 위임할까요?")) return;
    try {
      await props.transferHost(accountNumber);
    } catch {
      alert("모임장을 위임하지 못했어요.");
    }
  }

  async function handlePopularity(accountNumber: number, point: 1 | -1) {
    if (!confirm("이사람을 평가할까요?")) return;
    try {
      await props.updatePopularity(accountNumber, point);
    } catch {
      alert("평가하지 못했어요. 이미 평가했거나 아직 평가할 수 없는 모임이에요.");
    }
  }

  function handleLike(accountNumber: number) {
    handlePopularity(accountNumber, 1);
  }

  function handleDislike(accountNumber: number) {
    handlePopularity(accountNumber, -1);
  }

  const isHost = props.club.attendRole === "HOST";
  const isAttendee = isHost || props.club.attendRole === "MEMBER";
  const attendees = props.club.customerClubAttendeeDTO;
  const attendeeRows = [];

  for (let i = 0; i < attendees.length; i++) {
    const attendee = attendees[i];
    const isMe = attendee.accountNumber === props.myAccountNumber;

    const showPopularity = isAttendee && !isMe;
    const showKick = isHost && attendee.attendeeRole === 1;
    const showTransfer = showKick;

    attendeeRows.push(
      <MemberRow
        key={attendee.accountNumber}
        attendee={attendee}
        showPopularity={showPopularity}
        showKick={showKick}
        showTransfer={showTransfer}
        onLike={handleLike}
        onDislike={handleDislike}
        onKick={handleKick}
        onTransfer={handleTransfer}
      />
    );
  }

  return (
    <div className="club-members">
      <div className="member-heading">
        <div className="member-info">
          <span />
          <span>닉네임</span>
          <span className="member-role">역할</span>
          <span className="member-popularity">인기도</span>
        </div>
      </div>
      {attendeeRows}
    </div>
  );
}

export default ClubMembers;