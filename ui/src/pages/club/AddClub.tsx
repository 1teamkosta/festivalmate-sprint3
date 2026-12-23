import { useLocation, useNavigate } from "react-router";
import { addClub } from "../../utils/clubApi";
import type { ClubRequest } from "../../types/club";
import ClubsForm from "./ClubsForm";

interface AddClubLocationState {
  festivalNumber?: number;
  festivalName?: string;
}

function AddClub() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as AddClubLocationState | null) ?? {};

  const accountNumber = 25; // 임시 테스트용
  const festivalNumber = state.festivalNumber ?? 2786391; // DB에 실제로 있는 축제 번호로 변경
  const festivalName = state.festivalName ?? "테스트 축제"; // 임시 테스트용

  const handleAdd = (data: ClubRequest) => {
    addClub(data, accountNumber)
      .then(() => {
        navigate("/user/myClubDetail", { replace: true });
      })
      .catch((err) => {
        console.error("모임 생성 실패:", err);
      });
  };

  return (
    <ClubsForm
      festivalNumber={festivalNumber}
      festivalName={festivalName}
      onSubmit={handleAdd}
    />
  );
}

export default AddClub;
