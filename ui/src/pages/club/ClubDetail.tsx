// [수정] /user/clubDetail/:clubNumber URL 경로 파라미터를 읽기 위해 useParams 추가
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import Button from "../../components/common/Button";
import { useGoBack } from "../../hooks/useGoBack";
import { useClubDetail } from "../../hooks/useClubDetilePage";
import "./clubDetaile.css";
import ClubMembers from "./ClubMember";

function ClubDetail(props: { myClub?: boolean }) {
  const goBack = useGoBack(props.myClub ? "/user/myClubs" : "/user/findClubs");
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  // [추가] URL 경로 파라미터(:clubNumber) 지원
  const { clubNumber: paramClubNumber } = useParams();
  const clubNumber = Number(paramClubNumber) || location.state?.clubNumber || Number(searchParams.get("clubNumber"));
  const {
    club, myAccountNumber, message, join, leave, removeClub, kickAttendee, transferHost, updatePopularity,
  } = useClubDetail(clubNumber); //커스텀훅

  async function handleJoin() {
    if (!confirm("모임에 참여할까요?")) return;
    try {
      await join();
    } catch {
      alert("모임에 참가하지 못했어요.");
    }
  }

  async function handleLeave() {
    if (!confirm("모임에 탈퇴할까요?")) return;
    try {
      await leave();
      // [수정] 탈퇴 후 /user/findClubs 고정 이동 대신 이전 화면으로 이동
      goBack();
    } catch {
      alert("모임에서 탈퇴하지 못했어요.");
    }
  }

  async function handleRemove() {
    if (!confirm("모임을 삭제할까요?")) return;
    try {
      await removeClub();
      navigate("/user/findClubs", { replace: true });
    } catch {
      alert("모임을 삭제하지 못했어요.");
    }
  }

  if (!club) {
    return (
      <>
        <Header />
        <main className="user-page">
          <p>{message}</p>
        </main>
        <BottomNav />
      </>
    );
  }

  const isHost = club.attendRole === "HOST";
  const isAttendee = isHost || club.attendRole === "MEMBER";
  const curCount = club.curCount ?? 0;
  const maxCount = club.maxCount ?? 0;
  const isFull = curCount >= maxCount;


  return (
    <>
      <Header />
      <main className="user-page club-detail">
        <div className="page-heading">
          <div>
            <p>{club.purpose}</p>
            <h1>{club.clubName}</h1>
          </div>
          <button type="button" onClick={goBack}>
            <HugeiconsIcon icon={Cancel01Icon} size={32} />
          </button>
        </div>
        <p className="club-date">모임일시 {club.meetingDate?.slice(0, 16)}</p>
        <p className="club-description">{club.contents}</p>
        {isHost && (
          <div className="club-edit">
            {/* [수정] 라우트 경로를 setClub으로 맞추고 축제 정보만 state로 전달 (accountNumber는 JWT 처리) */}
            <Link
              className="button button-edit"
              to="/user/setClub"
              state={{
                clubNumber: club.clubNumber,
                festivalNumber: club.festivalNumber,
                festivalName: club.festivalName,
              }}
            >
              수정
            </Link>
            <Button buttonStyle="delete" onClick={handleRemove}>삭제</Button>
          </div>
        )}
        <div className="club-count">
          모임참여자 <span>{curCount}/{maxCount}명</span>
        </div>
        <ClubMembers club={club} myAccountNumber={myAccountNumber} myClub={props.myClub}
          kickAttendee={kickAttendee} transferHost={transferHost} updatePopularity={updatePopularity} />
        {club.attendRole === "!Member" && (
          <div className="club-join">
            <button type="button" className="button button-primary button-rounded" disabled={isFull} onClick={handleJoin}>
              모임 참가
            </button>
          </div>
        )}
        {isAttendee && (
          <Button rounded buttonStyle="danger" onClick={handleLeave}>
            모임 탈퇴
          </Button>
        )}
      </main>
      <BottomNav />
    </>
  );
}

export default ClubDetail;
