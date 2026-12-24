import { useLocation, useNavigate, useSearchParams } from "react-router";
import { addClub, getMyClubsByFestival } from "../../utils/clubApi";
import type { ClubRequest } from "../../types/club";
import ClubsForm from "./ClubsForm";

interface AddClubLocationState {
  festivalNumber?: number;
  festivalName?: string;
}

function AddClub() {
  const navigate = useNavigate();
  const location = useLocation();
  // [추가] query param 확인용
  const [searchParams] = useSearchParams();
  const state = (location.state as AddClubLocationState | null) ?? {};

  // [수정] location.state 우선, 없으면 query param에서 축제 일련번호와 축제 이름을 가져와 폼에 자동 입력
  const festivalNumber =
    state.festivalNumber ?? Number(searchParams.get("festivalNumber"));
  const festivalName =
    state.festivalName ?? searchParams.get("festivalName") ?? "";

  const handleAdd = (data: ClubRequest) => {
    // [수정] 백엔드 addClub이 void이므로 생성 직후 축제별 모임 목록을 조회해 가장 최근 clubNumber로 이동
    addClub(data)
      .then(() =>
        getMyClubsByFestival(data.festivalNumber, {
          purpose: data.purpose,
          keyword: data.clubName,
          page: 1,
        })
      )
      .then((res) => {
        const matched = res.list.filter((c) => c.clubName === data.clubName);
        const candidates = matched.length > 0 ? matched : res.list;
        const latestClubNumber = candidates.reduce(
          (max, c) => (c.clubNumber > max ? c.clubNumber : max),
          0
        );

        if (latestClubNumber) {
          navigate(`/user/clubDetail/${latestClubNumber}`, { replace: true });
        } else {
          navigate("/user/myClubs", { replace: true });
        }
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
