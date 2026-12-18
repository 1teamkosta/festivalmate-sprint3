import { Tick01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import Button from "../../components/common/Button";
import RoundButton from "../../components/common/RoundButton";
import { filterTags, selectedTags } from "../../utils/tagData";
import "../userPage.css";
import "./festivalsFilter.css";

function FestivalsFilter() {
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
        <Button fullWidth>선택하기</Button>
      </main>
      <BottomNav />
    </>
  );
}

export default FestivalsFilter;
