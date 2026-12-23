import { Tick01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import RoundButton from "../../components/common/RoundButton";
// import { useGoBack } from "../../hooks/useGoBack";
// import { filterTags, selectedTags } from "../../sampleData/tagData";
import "./festivalsFilter.css";
import { useEffect, useState } from "react";
import type { Tag } from "../../types/tag";
import axios from "axios";
import { useNavigate } from "react-router";
import { readFestivalSearch, saveFestivalSearch } from "../../utils/festivalSearchStorage";

function FestivalsFilter() {
  // const goBack = useGoBack("/");
  const prev = readFestivalSearch();
  const tagButtons = [];
  const [selectedTags, setSelectedTags] = useState<number[]>(prev?.tagNumbers ?? []); 
  const [filterTags, setfilterTags] = useState<Tag[]>([]);
  const [progressStatus, setProgressStatus] = useState<0|1|2|null>(prev?.progressStatus ?? null);
  const navigate = useNavigate();
  

  useEffect(() =>{
    axios.get("http://192.168.0.46:8881/festivalsFilter")
    .then(response =>{
      setfilterTags(response.data);
    })
    .catch(error => {
      console.error("연결 실패", error)
    })
  },[]);

  
  const tagClickHandling = (tagNumber: number) => {
  setSelectedTags((prev) =>
    prev.includes(tagNumber)? prev.filter((id) => id !== tagNumber) : [...prev, tagNumber])
  }
  const progressCilckHandling = (progress: 0|1|2|null) => {
    setProgressStatus((prev) => (prev === progress ? null : progress));
  };

  for (let i = 0; i < filterTags.length; i++) {
    const tag = filterTags[i];
    tagButtons.push(
      <RoundButton key={tag.tagNumber} {...tag} selected={selectedTags.includes(tag.tagNumber)} onClick={() => tagClickHandling(tag.tagNumber)} />
    );
  }
  const filterHandling = () => {

  

  saveFestivalSearch({
    page:prev?.page,
    searchBy:prev?.searchBy,
    keyword:prev?.keyword,
    sortType:prev?.sortType,
    sortDirection:prev?.sortDirection,
    progressStatus: progressStatus,
    tagNumbers: selectedTags,
  });
    navigate("/", {
    });
  };


  return (
    <>
      <Header />
      <main className="user-page festival-filter">
        <h1>검색 필터 선택</h1>
        <h2>진행상황</h2>
        <div className="filter-options">
          <button type="button" className="filter-upcoming" onClick={() => progressCilckHandling(2) }>
            {progressStatus === 2 && <HugeiconsIcon icon={Tick01Icon} size={20} strokeWidth={3} />}
            예정</button>
          <button type="button" className="filter-ongoing" onClick={() => progressCilckHandling(1) }>
            {progressStatus === 1 && <HugeiconsIcon icon={Tick01Icon} size={20} strokeWidth={3} />}
            진행중</button>
          <button type="button" className="filter-ended" onClick={() => progressCilckHandling(0) }>
            {progressStatus === 0 && <HugeiconsIcon icon={Tick01Icon} size={20} strokeWidth={3} />}
            종료
          </button>
        </div>
        <h2>태그</h2>
        <div className="filter-options">
          {tagButtons}
        </div>
        <button type="button" className="button button-primary button-full" onClick={filterHandling}>
          선택하기
        </button>
      </main>
      <BottomNav />
    </>
  );
}

export default FestivalsFilter;
