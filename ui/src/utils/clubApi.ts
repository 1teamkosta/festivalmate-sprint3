import { requestData } from "./axiosApi"; // 실제 requestData 경로로 맞춰주세요
import type { MyClubs, MyClubQuery, PageResponse, ClubRequest } from "../types/club";


export function getMyClubs(query: MyClubQuery) {
  return requestData<PageResponse<MyClubs>>({
    method: "GET",
    url: "/user/club/myClubs",
    params: query,
  });
}

export function getMyClubsByFestival(festivalNumber: number, query: MyClubQuery) {
  return requestData<PageResponse<MyClubs>>({
    method: "GET",
    url: `/user/club/festival/${festivalNumber}`,
    params: query,
  });
}

// [수정] 백엔드가 JWT에서 회원번호를 추출하므로 accountNumber 파라미터 제거
export function addClub(Request: ClubRequest) {
  return requestData<void>({
    method: "POST",
    url: "/user/club",
    data: Request,
  });
}

export function setClub(clubNumber: number, Request: ClubRequest) {
  return requestData<void>({
    method: "PUT",
    url: `/user/club/${clubNumber}`,
    data: Request,
  });
}
