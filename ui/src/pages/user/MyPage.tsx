import { Camera01Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link, useLocation } from "react-router";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import profileImage from "../../assets/defaultProfileIMG.svg";
import { likedFestivals, profile, profileTags, reviewedFestivals } from "../../utils/userData";
import UserFestivals from "./UserFestivals";
import DragRow from "./DragRow";
import "../userPage.css";
import "./myPage.css";

function MyPage() {
  const { state } = useLocation();
  const tags: typeof profileTags = state?.tags ?? profileTags;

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
            <img src={profileImage} alt="" />
            <button type="button"><HugeiconsIcon icon={Camera01Icon} size={16} /></button>
          </div>
          <div className="profile-info">
            <h2>
              <span>{profile.nickname}</span>
              <button type="button">
                <HugeiconsIcon icon={PencilEdit02Icon} size={20} />
              </button>
            </h2>
            <p>인기도: {profile.popularity}</p>
          </div>
        </div>
        <section>
          <h2>
            <Link to="/user/selectTag" state={{ tags }}>
              나의 선호태그 <HugeiconsIcon icon={PencilEdit02Icon} size={20} />
            </Link>
          </h2>
          <DragRow className="profile-tags">
            {tagChips}
          </DragRow>
        </section>
        <UserFestivals title="찜한 축제" festivals={likedFestivals} moreTo="/user/myFestivalLikes" />
        <UserFestivals title="평가한 축제" festivals={reviewedFestivals} moreTo="/user/myFestivalReviews" />
      </main>
      <BottomNav />
    </>
  );
}

export default MyPage;
