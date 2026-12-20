import { Tick01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import RoundButton from "../../components/common/RoundButton";
import { useGoBack } from "../../hooks/useGoBack";
import { filterTags, selectedTags } from "../../sampleData/tagData";
import "./festivalsFilter.css";

function FestivalsFilter() {
  const goBack = useGoBack("/user/");
  const tagButtons = [];

  for (let i = 0; i < filterTags.length; i++) {
    const tag = filterTags[i];
    tagButtons.push(
      <RoundButton key={tag.tagNumber} {...tag} selected={selectedTags.includes(tag.tagNumber)} />
    );
  }

  return (
    <>
      <Header />
      <main className="user-page festival-filter">
        <h1>검색 필터 선택</h1>
        <h2>진행상황</h2>
        <div className="filter-options">
          <button type="button" className="filter-upcoming">예정</button>
          <button type="button" className="filter-ongoing">진행중</button>
          <button type="button" className="filter-ended">
            <HugeiconsIcon icon={Tick01Icon} size={20} strokeWidth={3} />
            종료
          </button>
        </div>
        <h2>태그</h2>
        <div className="filter-options">
          {tagButtons}
        </div>
        <button type="button" className="button button-primary button-full" onClick={goBack}>
          선택하기
        </button>
      </main>
      <BottomNav />
    </>
  );
}

export default FestivalsFilter;
