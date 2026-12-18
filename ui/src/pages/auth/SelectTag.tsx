import { useState } from "react";
import Button from "../../components/common/Button";
import RoundButton from "../../components/common/RoundButton";
import Header from "../../components/layout/Header";
import type { Tag } from "../../types/tag";
import "./selectTag.css";

// axios 연결하면 지워야함 토글 함수도...
const tags: Tag[] = [
  { tagNumber: 1, tagName: "음식" },
  { tagNumber: 2, tagName: "전통 / 문화" },
];

function SelectTag() {
  const [selectedTags, setSelectedTags] = useState<number[]>([]);

  function toggleTag(number: number) {
    setSelectedTags(current =>
      current.includes(number)
        ? current.filter(tag => tag !== number)
        : [...current, number]
    );
  }

  return (
    <>
      <Header />
      <main className="select-tag-page">
        <div className="select-tag-heading">
          <h1>무엇을 좋아하세요?</h1>
          <p>딱 맞는 축제를 보여드립니다</p>
        </div>
        <div className="select-tag-list">
          {/*axios 연결후 아래 수정 필요함. */}
          {tags.map(tag => (
            <RoundButton
              key={tag.tagNumber}
              {...tag}
              selected={selectedTags.includes(tag.tagNumber)}
              onClick={() => toggleTag(tag.tagNumber)}
            />
          ))}
        </div>
        <Button fullWidth>등록하기</Button>
      </main>
    </>
  );
}

export default SelectTag;
