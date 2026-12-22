import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import Button from "../../components/common/Button";
import RoundButton from "../../components/common/RoundButton";
import Header from "../../components/layout/Header";
import type { Tag } from "../../types/tag";
import { allTags, tags } from "../../sampleData/tagData";
import "./selectTag.css";
import { updateSelectTag } from "../../utils/userApi";

function SelectTag() {
  const { state } = useLocation();
  const fromMyPage = Boolean(state?.tags);
  const options = fromMyPage ? allTags : tags;
  const [selectedTags, setSelectedTags] = useState<Tag[]>(state?.tags ?? []);

  function toggleTag(tag: Tag, selected: boolean) {
    if (selected) {
      setSelectedTags(selectedTags.filter(item => item.tagNumber !== tag.tagNumber));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  }

  const tagButtons = [];

  for (let i = 0; i < options.length; i++) {
    const tag = options[i];
    const selected = selectedTags.some(item => item.tagNumber === tag.tagNumber);
    tagButtons.push(
      <RoundButton
        key={tag.tagNumber}
        {...tag}
        selected={selected}
        onClick={() => toggleTag(tag, selected)}
      />
    );
  }

  const navigate = useNavigate();

  async function saveTags() {
    const tagNumbers: number[] = [];

    for (let i = 0; i < selectedTags.length; i++) {
      tagNumbers.push(selectedTags[i].tagNumber);
    }

    await updateSelectTag(tagNumbers);

    navigate("/user/mypage", { replace: true });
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
          {tagButtons}
        </div>
        {fromMyPage ? (
          <button
            type="button"
            className="button button-primary button-full"
            onClick={saveTags}
          >
            등록하기
          </button>
        ) : (
          <Button fullWidth>등록하기</Button>
        )}
      </main>
    </>
  );
}

export default SelectTag;
