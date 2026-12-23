import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { getClubDetail, setClub } from "../../utils/clubApi";
import type { ClubDetail, ClubRequest } from "../../types/club";
import ClubsForm from "./ClubsForm";

interface EditClubLocationState {
  clubNumber?: number;
  festivalNumber?: number;
  festivalName?: string;
}

function EditClub() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as EditClubLocationState | null) ?? {};

  const clubNumber = state.clubNumber ?? 1; // 임시 테스트용 (DB에 있는 모임 번호)
  const [club, setClub] = useState<ClubDetail | undefined>(undefined);

  // 1. 처음 진입 시 기존 모임 정보 조회
  useEffect(() => {
    if (!clubNumber) return;

    getClubDetail(clubNumber)
      .then((data: ClubDetail) => {
        setClub(data);
      })
      .catch((err: unknown) => {
        console.error("모임 정보 조회 실패:", err);
      });
  }, [clubNumber]);

  // 2. 수정 완료 시 호출
  const handleEdit = (data: ClubRequest) => {
    updateClub(clubNumber, data)
      .then(() => {
        navigate("/user/myClubDetail", { replace: true });
      })
      .catch((err: unknown) => {
        console.error("모임 수정 실패:", err);
      });
  };

  return (
    <ClubsForm
      key={club?.clubNumber ?? "empty"}
      edit
      festivalNumber={state.festivalNumber ?? club?.festivalNumber ?? 0}
      festivalName={state.festivalName ?? ""}
      initialData={club}
      onSubmit={handleEdit}
    />
  );
}

export default EditClub;
