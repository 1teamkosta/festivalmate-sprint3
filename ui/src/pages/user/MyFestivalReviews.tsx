import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import UserFestivals from "./UserFestivals";
import { useMyPage } from "../../hooks/useMyPage";

function MyFestivalReviews() {
  const { myPage } = useMyPage();
  return (
    <>
      <Header />
      <main className="user-page">
        <UserFestivals title="평가한 축제" festivals={myPage?.reviewFestivals ?? []} />
      </main>
      <BottomNav />
    </>
  );
}

export default MyFestivalReviews;
