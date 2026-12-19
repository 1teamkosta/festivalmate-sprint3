import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { reviewedFestivals } from "../../sampleData/userData";
import UserFestivals from "./UserFestivals";

function MyFestivalReviews() {
  return (
    <>
      <Header />
      <main className="user-page">
        <UserFestivals title="평가한 축제" festivals={reviewedFestivals} />
      </main>
      <BottomNav />
    </>
  );
}

export default MyFestivalReviews;
