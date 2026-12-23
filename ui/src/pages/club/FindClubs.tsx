// import Clubs from "./Clubs";

// function FindClubs() {
//   return <Clubs />;
// }

// export default FindClubs;
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { getMyClubsByFestival } from "../../utils/clubApi";
import type { MyClubs, ClubPurpose, MyClubQuery } from "../../types/club";
import Clubs from "./Clubs";

function FindClubs() {
  const [searchParams] = useSearchParams();
  const festivalNumber = Number(searchParams.get("festivalNumber"));

  const [clubs, setClubs] = useState<MyClubs[]>([]);
  const [purpose, setPurpose] = useState<ClubPurpose>("음식메이트");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const accountNumber = 25; // 테스트용 변경필요

  useEffect(() => {
    if (!festivalNumber) return;

    const params: MyClubQuery = { accountNumber, purpose, page };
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
  }, [festivalNumber, accountNumber, purpose, page, keyword]);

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
      addLink={`/user/clubsForm?festivalNumber=${festivalNumber}`}
    />
  );
}

export default FindClubs;
