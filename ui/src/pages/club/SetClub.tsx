import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { setClub } from "../../utils/clubApi";
import { getClubDetail } from "../../utils/clubDetailApi";
import type { ClubDetail } from "../../types/ClubDetail";
import type { ClubPurpose, ClubRequest } from "../../types/club";
import ClubsForm from "./ClubsForm";

interface EditClubLocationState {
  clubNumber?: number;
  accountNumber?: number;
  festivalNumber?: number;
  festivalName?: string;
}

function EditClub() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as EditClubLocationState | null) ?? {};

  const accountNumber = state.accountNumber ?? 25; // 임시 테스트용
  const clubNumber = state.clubNumber ?? 1; // 임시 테스트용 (DB에 있는 모임 번호)
  const [club, setClubData] = useState<ClubDetail | undefined>(undefined);

  useEffect(() => {
    if (!clubNumber) return;

    getClubDetail(clubNumber)
      .then((data: ClubDetail) => {
        setClubData(data);
      })
      .catch((err) => {
        console.error("모임 정보 조회 실패:", err);
      });
  }, [clubNumber, accountNumber]);

  const handleEdit = (data: ClubRequest) => {
    setClub(clubNumber, data)
      .then(() => {
        navigate(`/user/clubDetail/${clubNumber}`, { replace: true });
      })
      .catch((err) => {
        console.error("모임 수정 실패:", err);
      });
  };

  return (
    <ClubsForm
      key={club?.clubNumber ?? "empty"}
      edit
      festivalNumber={club?.festivalNumber ?? state.festivalNumber ?? 0}
      festivalName={club?.festivalName ?? state.festivalName ?? ""}
      initialData={
        club
          ? {
              ...club,
              purpose: club.purpose as ClubPurpose,
              contents: club.contents ?? "",
            }
          : undefined
      }
      onSubmit={handleEdit}
    />
  );
}

export default EditClub;
