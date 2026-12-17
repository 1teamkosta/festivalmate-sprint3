import { Route, Routes } from 'react-router'
import './style/index.css'
import MyPage from './pages/user/MyPage'
import Festivals from './pages/festival/Festivals'
import MyClubs from './pages/club/MyClubs'
import Notices from './pages/notice/Notices'

function FestivalApp() {
  return (
    <>
      <Routes>
        <Route path='/user'>
          <Route index element={<Festivals />} />
          <Route path='/myClubs' element={<MyClubs />} />
          <Route path='/mypage' element={<MyPage />} />
          <Route path='/notices' element={<Notices />} />
        </Route>
      </Routes>
    </>
  )
}

export default FestivalApp
