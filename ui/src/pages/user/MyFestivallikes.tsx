import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { likedFestivals } from "../../sampleData/userData";
import UserFestivals from "./UserFestivals";

function MyFestivallikes() {
  return (
    <>
      <Header />
      <main className="user-page">
        <UserFestivals title="찜한 축제" festivals={likedFestivals} />
      </main>
      <BottomNav />
    </>
  );
}

export default MyFestivallikes;
