import { PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link, useNavigate } from "react-router";
import FestivalCard from "../../components/common/FestivalCard";
import RoundButton from "../../components/common/RoundButton";
import SearchField from "../../components/common/SearchField";
import BottomNav from "../../components/layout/BottomNav";
import Header from "../../components/layout/Header";
import "./festivals.css";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Festival } from "../../types/festival";
import { readFestivalSearch, saveFestivalSearch } from "../../utils/festivalSearchStorage";

function Festivals() {
  const search = readFestivalSearch();
  const festivalCards = [];
  const [festivals, setFetival] = useState<Festival[]>([]);
  const [page, setPage] = useState(search?.page ?? 1);
  const [keyword, setKeyword] = useState<string|null>(search?.keyword ?? null);
  const [searchBy, setSearchBy] = useState<string|null>(search?.searchBy ?? null);
  const [sortType, setSortType] = useState<string>(search?.sortType ?? "endDate");
  const [sortDirection, setSortDirection] = useState<string>(search?.sortType ?? "DESC");
  const navigate = useNavigate();
  
  useEffect(() =>{
    

    axios.get("http://localhost:8881/festivals",{
          params: {
            page:page,
            searchBy:searchBy,
            keyword:keyword,
            sortType:sortType,
            sortDirection:sortDirection,
            filterByProgressStatus:search?.progressStatus,
            tagId:search?.tagNumbers
          }
    })
    .then(response => {
      const list = response.data.list ?? [];
      setFetival((prev) => (page === 1 ? list : [...prev, ...list]));
      // setFetival(response.data.list);
    })
    .catch(error =>{
      console.error("연결 실패", error);
    })
  },[page, keyword, sortType, sortDirection])

  for (let i = 0; i < festivals.length; i++) {
    const festival = festivals[i];
    festivalCards.push(
      <Link key={festival.festivalNumber} to="/festivalDetail" state={{ festivalNumber: festival.festivalNumber }}>
        <FestivalCard {...festival} />
      </Link>
    );
  }
  const selectSort = (sort:string) =>{
    setSortType(sort)
    setSortDirection("DESC")
  }
  const filterHandling = () => {
  saveFestivalSearch({
    page:page,
    searchBy:searchBy,
    keyword:keyword,
    sortType:sortType,
    sortDirection:sortDirection,
    progressStatus: search?.progressStatus,
    tagNumbers: search?.tagNumbers
  });
    navigate("/festivalsFilter", {
    });
  };

  // 2. 스크롤 끝 감지 (window 스크롤 기준)
  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
      if (nearBottom) setPage((p) => p + 1);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Header />
      <main className="user-page festivals-page">
        <div className="festivals-heading">
          <h1>축제 조회</h1>
          <div className="festivals-sort">
            <select value={sortType} onChange={(e) => selectSort(e.target.value )}  >
              <option value="endDate">종료일순</option>
              <option value="festivalLikeCount">찜 많은순</option>
            </select>
            <HugeiconsIcon icon={PlayIcon} size={14} />
          </div>
          <Link to="/festivalsFilter" onClick={filterHandling}>필터</Link>
        </div>
        <SearchField searchStyle="outlined" onChangeSearchBy={setSearchBy} onSearch={(newKeyword) => {setPage(1); setKeyword(newKeyword);}} />
        <div className="festivals-list">
          {festivalCards}
        </div>
        <div className="festivals-up">
          <RoundButton buttonStyle="up" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}/>
        </div>
      </main>
      <BottomNav />
    </>
  );
}

export default Festivals;
