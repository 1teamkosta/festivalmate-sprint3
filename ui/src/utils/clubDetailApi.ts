import type { ClubDetail } from "../types/ClubDetail";
import { requestData } from "./axiosApi";

// [수정] 백엔드가 JWT에서 회원번호를 추출하므로 accountNumber / hostAccountNumber 파라미터 제거
export function getClubDetail(clubNumber: number) {
  return requestData<ClubDetail>({
    method: "GET",
    url: `/user/club/${clubNumber}`,
    withCredentials: true,
  });
}

export function joinClub(clubNumber: number) {
  return requestData<void>({
    method: "POST",
    url: `/user/club/${clubNumber}/attendees`,
    withCredentials: true,
  });
}

export function leaveClub(clubNumber: number) {
  return requestData<void>({
    method: "DELETE",
    url: `/user/club/${clubNumber}/attendees`,
    withCredentials: true,
  });
}

export function deleteClub(clubNumber: number) {
  return requestData<void>({
    method: "PUT",
    url: `/user/club/${clubNumber}/status`,
    withCredentials: true,
  });
}

export function kickClubAttendee(clubNumber: number, targetAccountNumber: number) {
  return requestData<void>({
    method: "PUT",
    url: `/user/club/${clubNumber}/attendees/${targetAccountNumber}/kick`,
    withCredentials: true,
  });
}

export function updateAttendeePopularity(
  clubNumber: number,
  reviewedAccountNumber: number,
  point: 1 | -1
) {
  return requestData<void>({
    method: "POST",
    url: `/user/club/${clubNumber}/popularity`,
    data: { reviewedAccountNumber, point },
    withCredentials: true,
  });
}

export function transferClubHost(clubNumber: number, targetAccountNumber: number) {
  return requestData<void>({
    method: "PUT",
    url: `/user/club/${clubNumber}/host/${targetAccountNumber}`,
    withCredentials: true,
  });
}
