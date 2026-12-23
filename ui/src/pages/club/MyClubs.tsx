// import Clubs from "./Clubs";

// function MyClubs() {
//   return <Clubs myClubs />;
// }

// export default MyClubs;

import { useEffect, useState } from "react";
import { getMyClubs } from "../../utils/clubApi";
import type { ClubsProps, MyClubs, ClubPurpose, MyClubQuery } from "../../types/club";
import Clubs from "./Clubs";

function MyClubs() {
  const [clubs, setClubs] = useState<MyClubs[]>([]);
  const [purpose, setPurpose] = useState<ClubPurpose>("음식메이트");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const accountNumber = 25; // 테스트용 변경필요

  useEffect(() => {
    const params: MyClubQuery = { accountNumber, purpose, page };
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
  }, [accountNumber, purpose, page, keyword]);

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
