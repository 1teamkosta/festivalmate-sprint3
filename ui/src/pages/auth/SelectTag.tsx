import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import RoundButton from "../../components/common/RoundButton";
import Header from "../../components/layout/Header";
import type { Tag } from "../../types/tag";
import "./selectTag.css";
import { getTags, updateSelectTag } from "../../utils/userApi";

function SelectTag() {
  const { state } = useLocation();
  const fromMyPage = Boolean(state?.tags);
  const [options, setOptions] = useState<Tag[]>([]);
  useEffect(() => {
    getTags().then(setOptions);
  }, []);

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

  async function saveTags() {
    const tagNumbers: number[] = [];
    for (let i = 0; i < selectedTags.length; i++) {
      tagNumbers.push(selectedTags[i].tagNumber);
    }
    await updateSelectTag(tagNumbers);
  }

  const navigate = useNavigate();
  async function finishEdit() {
    saveTags()
    navigate("/user/mypage", { replace: true });
  }
  async function finishSignup() {
    await saveTags()
    sessionStorage.clear()
    navigate("/login", { state: { from: "login" } });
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
          {tagButtons}
        </div>
        {fromMyPage ? (
          <button
            type="button"
            className="button button-primary button-full"
            onClick={finishEdit}
          >
            등록하기
          </button>
        ) : (
          <button
            type="button"
            className="button button-primary button-full"
            onClick={finishSignup}
          >등록하기</button>
        )}
      </main>
    </>
  );
}

export default SelectTag;
