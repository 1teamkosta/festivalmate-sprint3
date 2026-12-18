import { Link } from "react-router";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import Button from "../../components/common/Button";
import MemberRow from "../../components/common/MemberRow";
import { attendees, clubs, members, meetingTime } from "../../utils/clubData";
import "../userPage.css";
import "./clubs.css";

function ClubDetail(props: { myClub?: boolean }) {
  const club = clubs[0];

  const memberRows = [];

  for (const attendee of attendees) {
    if (attendee.clubNumber !== club.clubNumber) continue;
    const member = members.find(item => item.accountNumber === attendee.accountNumber);
    if (!member) continue;

    const showActions = props.myClub && attendee.attendeeRole === 1;
    memberRows.push(
      <MemberRow
        key={attendee.attendeeId}
        {...member}
        attendee={attendee}
        showLikes={showActions}
        showOwnerActions={showActions}
      />
    );
  }

  return (
    <>
      <Header />
      <main className="user-page club-detail">
        <div className="page-heading">
          <div>
            <p>{club.purpose}</p>
            <h1>{club.clubName}</h1>
          </div>
          <Link to={props.myClub ? "/user/myClubs" : "/user/findClubs"}><HugeiconsIcon icon={Cancel01Icon} size={32} /></Link>
        </div>
        <p className="club-date">모임일시 {club.meetingDate} {meetingTime}</p>
        <p className="club-description">{club.contents}</p>
        {props.myClub && (
          <div className="club-edit">
            <Link className="button button-edit" to="/user/editClub">수정</Link>
            <Button buttonStyle="delete">삭제</Button>
          </div>
        )}
        <div className="club-count">
          모임참여자 <span>{club.curCount}/{club.maxCount}명</span>
        </div>
        <div className="club-members">
          <div className="member-info">
            <span /><span>닉네임</span><span>역할</span><span>인기도</span>
          </div>
          {memberRows}
        </div>
        <Button rounded buttonStyle={props.myClub ? "danger" : "primary"}>
          {props.myClub ? "모임 탈퇴" : "모임 참가"}
        </Button>
      </main>
      <BottomNav />
    </>
  );
}

export default ClubDetail;
