import { Route, Routes } from 'react-router'
import MyPage from './pages/user/MyPage'
import MyFestivalLikes from './pages/user/MyFestivallikes'
import MyFestivalReviews from './pages/user/MyFestivalReviews'
import Festivals from './pages/festival/Festivals'
import FestivalDetail from './pages/festival/FestivalDetail'
import FestivalsFilter from './pages/festival/FestivalsFilter'
import MyClubs from './pages/club/MyClubs'
import FindClubs from './pages/club/FindClubs'
import ClubDetail from './pages/club/ClubDetail'
import ClubsForm from './pages/club/ClubsForm'
import Notices from './pages/notice/Notices'
import NoticesDetail from './pages/notice/NoticesDetail'
import Signup from './pages/auth/Signup'
import SelectTag from './pages/auth/SelectTag'
import Login from './pages/auth/Login'
import GoogleOAuth from './pages/auth/GoogleOAuth'
import { useSavePage } from './hooks/useSavePage'
import RequireLogin from './components/common/RequireLogin'
import AddClub from './pages/club/AddClub' // [추가]


function FestivalApp() {
  useSavePage()

  return (
    <>
      <Routes>
        <Route index element={<Festivals />} />
        <Route path='festivalDetail' element={<FestivalDetail />} />
        <Route path='festivalsFilter' element={<FestivalsFilter />} />
        <Route path='notices' element={<Notices />} />
        <Route path='noticesDetail' element={<NoticesDetail />} />
        <Route path='signup' element={<Signup />} />
        <Route path='selectTag' element={<SelectTag />} />
        <Route path='login' element={<Login />} />
        <Route path="oAuth" element={<GoogleOAuth />} />
        <Route path='/user' element={<RequireLogin />}>
          <Route path='findClubs' element={<FindClubs />} />
          <Route path='clubDetail' element={<ClubDetail />} />
          <Route path='myClubs' element={<MyClubs />} />
          <Route path='myClubDetail' element={<ClubDetail myClub />} />
          <Route path='editClub' element={<ClubsForm edit />} />
          <Route path='clubsForm' element={<ClubsForm />} />
          <Route path='addClub' element={<AddClub />} /> {/* [추가] */}
          <Route path='mypage' element={<MyPage />} />
          <Route path='myFestivalLikes' element={<MyFestivalLikes />} />
          <Route path='myFestivalReviews' element={<MyFestivalReviews />} />
        </Route>
      </Routes>
    </>
  )
}

export default FestivalApp
