import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import UserFestivals from "./UserFestivals";
import { useMyPage } from "../../hooks/useMyPage";

function MyFestivallikes() {
  const { myPage } = useMyPage();
  return (
    <>
      <Header />
      <main className="user-page">
        <UserFestivals title="찜한 축제" festivals={myPage?.likeFestivals ?? []} />
      </main>
      <BottomNav />
    </>
  );
}

export default MyFestivallikes;
