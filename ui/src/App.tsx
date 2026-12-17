import { useState } from "react";
import Button from "./components/common/Button";
import ClubCard from "./components/common/ClubCard";
import FestivalCard from "./components/common/FestivalCard";
import MemberRow from "./components/common/MemberRow";
import NoticeCard from "./components/common/NoticeCard";
import RoundButton from "./components/common/RoundButton";
import SearchField from "./components/common/SearchField";
import TextField from "./components/common/TextField";
import BottomNav from "./components/layout/BottomNav";
import type { BottomPage } from "./components/layout/BottomNav";
import Header from "./components/layout/Header";
import type { Club } from "./types/club";
import type { Festival } from "./types/festival";
import type { Notice } from "./types/notice";

const festivals: Festival[] = [
  { festivalNumber: 1, festivalName: "김천 김밥축제", tagName: "음식", color: "var(--tag-color-pastel-06)", startDate: "2026.10.30", endDate: "2026.11.30", address: "김천시 시민공원" },
  { festivalNumber: 2, festivalName: "겨울빛 축제", tagName: "야경", color: "var(--tag-color-pastel-10)", startDate: "2026.12.19", endDate: "2027.01.03", address: "서울광장" },
  { festivalNumber: 3, festivalName: "연말 음악회", tagName: "공연", color: "var(--tag-color-pastel-13)", startDate: "2026.12.31", address: "문화예술회관" },
];

const club: Club = {
  clubNumber: 1,
  clubName: "김밥메이트 모집합니다.",
  meetingDate: "2026.12.10",
  curCount: 2,
  maxCount: 5,
};

const notice: Notice = {
  noticeNumber: 1,
  title: "모임 개설·운영 기능 업데이트 안내",
  inDate: "2026.12.10",
};

const panel = {
  display: "grid",
  alignContent: "start",
  minWidth: 0,
  gap: 14,
  padding: 20,
  border: "1px solid var(--color-gray-100)",
  borderRadius: 14,
};

const heading = { fontSize: 22, fontWeight: 700 };
const row = { display: "flex", flexWrap: "wrap" as const, alignItems: "center", gap: 8 };

export function App() {
  const [activePage, setActivePage] = useState<BottomPage>("festivals");

  return (
    <>
      <Header />
      <main style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
        gap: 16,
        maxWidth: 1000,
        margin: "0 auto",
        padding: "16px 16px calc(16px + var(--bottom-nav-height) + env(safe-area-inset-bottom))",
        color: "var(--color-black)",
        fontFamily: 'Pretendard, "Malgun Gothic", sans-serif',
        lineHeight: 1.4,
      }}>
        <section style={panel}>
          <h2 style={heading}>로그인</h2>
          <TextField label="아이디" value="festivalmate" />
          <TextField label="비밀번호" type="password" value="sample1234" status="error" message="비밀번호가 일치하지 않습니다" />
          <Button fullWidth>로그인</Button>
          <Button buttonStyle="google" fullWidth>Google로 계속하기</Button>
          <h2 style={heading}>관심사 태그</h2>
          <div style={row}>
            <RoundButton tagNumber={1} tagName="전통 / 문화" />
            <RoundButton tagNumber={2} tagName="꽃" selected />
          </div>
        </section>

        <section style={panel}>
          <h2 style={heading}>회원가입</h2>
          <TextField label="닉네임" value="페스티벌 메이트" />
          <TextField label="아이디" value="festivalmate" status="id-available" />
          <TextField label="비밀번호" type="password" value="sample1234" message="영문, 숫자, 특수기호 포함 8글자 이상" />
          <TextField label="비밀번호 확인" type="password" value="sample1230" status="error" message="비밀번호가 일치하지 않습니다" />
          <TextField label="이메일" type="email" value="festivalmate@fest.com" status="email-available" />
          <Button fullWidth>가입하기</Button>
        </section>

        <section style={panel}>
          <h2 style={heading}>축제 조회</h2>
          <SearchField searchStyle="outlined" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
            {festivals.map(festival => <FestivalCard key={festival.festivalNumber} {...festival} />)}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <RoundButton buttonStyle="up" label="맨 위로" />
          </div>
        </section>

        <section style={panel}>
          <h2 style={heading}>모임 찾기</h2>
          <SearchField />
          <ClubCard {...club} />
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <RoundButton buttonStyle="add" label="모임 생성" />
          </div>
        </section>

        <section style={panel}>
          <h2 style={heading}>모임 상세</h2>
          <div style={{ ...row, justifyContent: "flex-end" }}>
            <Button buttonStyle="edit">수정</Button>
            <Button buttonStyle="delete">삭제</Button>
          </div>
          <MemberRow accountNumber={1} nickname="최김밥" popularity={11}
            attendee={{ attendeeId: 1, attendeeRole: 0 }} />
          <MemberRow accountNumber={2} nickname="김축제" popularity={-4}
            attendee={{ attendeeId: 2, attendeeRole: 1 }} showLikes showOwnerActions />
          <div style={{ display: "grid", justifyItems: "center", gap: 10 }}>
            <Button rounded>모임 참가</Button>
            <Button buttonStyle="danger" rounded>모임 탈퇴</Button>
          </div>
        </section>

        <section style={panel}>
          <h2 style={heading}>공지사항</h2>
          <NoticeCard {...notice} />
        </section>
      </main>
      <BottomNav activePage={activePage} onPageChange={setActivePage} />
    </>
  );
}
