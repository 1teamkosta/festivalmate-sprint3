import { Camera01Icon, PencilEdit02Icon, Tick01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import profileImage from "../../assets/defaultProfileIMG.svg";
import UserFestivals from "./UserFestivals";
import DragRow from "./DragRow";
import "./myPage.css";
import { useState } from "react";
import type { Tag } from "../../types/tag";
import { useMyPage } from "../../hooks/useMyPage";
import { uploadImage } from "../../utils/uploadImage";

function MyPage() {
  const { myPage, saveNickname, saveProfileImage } = useMyPage(); //커스텀훅
  const [isEditing, setIsEditing] = useState(false);
  const [nicknameInput, setNicknameInput] = useState("");

  function startEditing() {
    setNicknameInput(myPage?.nickname ?? "");
    setIsEditing(true);
  }

  async function changeNickname() {
    const nickname = nicknameInput.trim();
    if (!nickname) return;

    await saveNickname(nickname);
    setIsEditing(false);
  }

  async function changeProfileImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const imageUrl = await uploadImage(file);
    await saveProfileImage(imageUrl);
  }

  const tags: Tag[] = myPage?.myTags ?? [];
  const tagChips = [];
  for (let i = 0; i < tags.length; i++) {
    const tag = tags[i];
    tagChips.push(
      <span key={tag.tagNumber}>{tag.tagName}</span>
    );
  }

  return (
    <>
      <Header />
      <main className="user-page my-page">
        <h1>마이페이지</h1>
        <div className="profile-card">
          <div className="profile-image">
            <img src={myPage?.profileImage || profileImage} alt="" />
            <div className="camera-input">
              <HugeiconsIcon icon={Camera01Icon} size={16} />
              <input type="file" accept="image/*" onChange={changeProfileImage} />
            </div>
          </div>
          <div className="profile-info">
            <h2>
              {isEditing ? (
                <input className="nickname-input" value={nicknameInput}
                  onChange={event => setNicknameInput(event.target.value)}
                />
              ) : (
                <span>{myPage?.nickname}</span>
              )}
              {isEditing ? (
                <button type="button" onClick={changeNickname}>
                  <HugeiconsIcon icon={Tick01Icon} size={20} />
                </button>
              ) : (
                <button type="button" onClick={startEditing}>
                  <HugeiconsIcon icon={PencilEdit02Icon} size={20} />
                </button>
              )}
            </h2>
            <p>인기도: {myPage?.popularity}</p>
          </div>
        </div>
        <section>
          <h2>
            <Link to="/selectTag" state={{ tags }}>
              나의 선호태그 <HugeiconsIcon icon={PencilEdit02Icon} size={20} />
            </Link>
          </h2>
          <DragRow className="profile-tags">
            {tagChips}
          </DragRow>
        </section>
        <UserFestivals title="찜한 축제" festivals={myPage?.likeFestivals ?? []} moreTo="/user/myFestivalLikes" />
        <UserFestivals title="평가한 축제" festivals={myPage?.reviewFestivals ?? []} moreTo="/user/myFestivalReviews" />
      </main>
      <BottomNav />
    </>
  );
}

export default MyPage;
