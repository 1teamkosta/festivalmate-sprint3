import { useEffect, useState } from "react";
import { getMyClubs } from "../../utils/clubApi";
import type { MyClubs as MyClubsType, ClubPurpose, MyClubQuery } from "../../types/club";
import Clubs from "./Clubs";

function MyClubs() {
  const [clubs, setClubs] = useState<MyClubsType[]>([]);
  const [purpose, setPurpose] = useState<ClubPurpose>("음식메이트");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    // [수정] 백엔드가 JWT에서 회원번호를 추출하므로 accountNumber 없이 바로 조회
    const params: MyClubQuery = { purpose, page };
    if (keyword) {
      params.keyword = keyword;
    }

    getMyClubs(params)
      .then((data) => {
        console.log("내 모임 응답:", data);
        setClubs(data.list);
      })
      .catch((err) => {
        console.error("내 모임 조회 실패:", err);
      });
  }, [purpose, page, keyword]);

  return (
    <Clubs
      myClubs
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
    />
  );
}

export default MyClubs;
