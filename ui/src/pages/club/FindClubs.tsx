import { useEffect, useState } from "react";
// [수정] location.state로 전달되는 축제 정보를 받기 위해 useLocation 추가
import { useLocation, useSearchParams } from "react-router";
import { getMyClubsByFestival } from "../../utils/clubApi";
import type { MyClubs, ClubPurpose, MyClubQuery } from "../../types/club";
import Clubs from "./Clubs";

interface FindClubsLocationState {
  festivalNumber?: number;
  festivalName?: string;
}

function FindClubs() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const state = (location.state as FindClubsLocationState | null) ?? {};
  const festivalNumber = state.festivalNumber ?? Number(searchParams.get("festivalNumber"));
  const festivalName = state.festivalName ?? searchParams.get("festivalName") ?? "";

  const [clubs, setClubs] = useState<MyClubs[]>([]);
  const [purpose, setPurpose] = useState<ClubPurpose>("음식메이트");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    // [수정] 백엔드가 JWT에서 회원번호를 추출하므로 festivalNumber만 확인하고 조회
    if (!festivalNumber) return;

    const params: MyClubQuery = { purpose, page };
    if (keyword) {
      params.keyword = keyword;
    }

    getMyClubsByFestival(festivalNumber, params)
      .then((data) => {
        console.log("축제별 모임 조회 응답:", data);
        setClubs(data.list);
      })
      .catch((err) => {
        console.error("축제별 모임 조회 실패:", err);
      });
  }, [festivalNumber, purpose, page, keyword]);

  return (
    <Clubs
      clubs={clubs}
      purpose={purpose}
      onPurposeChange={(nextPurpose) => {
        setPurpose(nextPurpose);
        setKeyword("");
        setPage(1);
      }}
      onSearch={(nextKeyword) => {
        setKeyword(nextKeyword);
        setPage(1);
      }}
      // [수정] 모임 생성 페이지 경로를 addClub으로 맞추고 축제 일련번호/이름을 state로 전달
      addLink="/user/addClub"
      addState={{ festivalNumber, festivalName }}
    />
  );
}

export default FindClubs;
