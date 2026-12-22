import type { Account } from "../types/account";
import type { Attendee } from "../types/attendee";
import type { Club } from "../types/club";

const clubInfo = {
  purpose: "음식메이트",
  festivalNumber: 1,
  contents: "김천 김밥축제에서 다양한 먹거리를 함께 나눠 먹을 분을 구합니다.\n먹고 싶은 메뉴를 이야기하고 편하게 함께 즐겨요!",
};

export const clubs: Club[] = [
  { ...clubInfo, clubNumber: 1, clubName: "김밥 배터지게 먹을사람~~~!!", meetingDate: "2026.12.10", curCount: 2, maxCount: 5 },
  { ...clubInfo, clubNumber: 2, clubName: "김밥메이트 모집합니다.", meetingDate: "2026.12.10", curCount: 4, maxCount: 6 },
  { ...clubInfo, clubNumber: 3, clubName: "오늘 김밥을 54000개 먹을거야", meetingDate: "2026.12.09", curCount: 4, maxCount: 4 },
  { ...clubInfo, clubNumber: 4, clubName: "김밥 같이 나눠 먹어요", meetingDate: "2026.12.08", curCount: 3, maxCount: 5 },
  { ...clubInfo, clubNumber: 5, clubName: "돼지 모집", meetingDate: "2026.12.08", curCount: 6, maxCount: 8 },
];

export const members: Account[] = [
  { accountNumber: 1, nickname: "최김밥", popularity: 11 },
  { accountNumber: 2, nickname: "김축제", popularity: -4 },
  { accountNumber: 3, nickname: "신중동불주먹", popularity: 88 },
  { accountNumber: 4, nickname: "김말이", popularity: 23 },
  { accountNumber: 5, nickname: "참치", popularity: 17 },
  { accountNumber: 6, nickname: "소풍", popularity: 30 },
];

export const attendees: Attendee[] = [];
for (const club of clubs) {
  const count = club.curCount ?? 0;
  for (let i = 0; i < count; i++) {
    attendees.push({
      attendeeId: attendees.length + 1,
      clubNumber: club.clubNumber,
      accountNumber: members[i].accountNumber,
      attendeeRole: i === 0 ? 0 : 1,
    });
  }
}

export const meetingTime = "14:00";
