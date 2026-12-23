import type { ClubDetail } from "../types/ClubDetail";
import { requestData } from "./axiosApi";

export function getClubDetail(clubNumber: number, accountNumber: number) {
  return requestData<ClubDetail>({
    method: "GET",
    url: `/user/club/${clubNumber}`,
    params: { accountNumber },
    withCredentials: true,
  });
}

export function joinClub(clubNumber: number, accountNumber: number) {
  return requestData<void>({
    method: "POST",
    url: `/user/club/${clubNumber}/attendees`,
    params: { accountNumber },
    withCredentials: true,
  });
}

export function leaveClub(clubNumber: number, accountNumber: number) {
  return requestData<void>({
    method: "DELETE",
    url: `/user/club/${clubNumber}/attendees`,
    params: { accountNumber },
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

export function kickClubAttendee( clubNumber: number, hostAccountNumber: number, targetAccountNumber: number) {
  return requestData<void>({
    method: "PUT",
    url: `/user/club/${clubNumber}/attendees/${targetAccountNumber}/kick`,
    params: { hostAccountNumber },
    withCredentials: true,
  });
}

export function updateAttendeePopularity( clubNumber: number, accountNumber: number,
  reviewedAccountNumber: number, point: 1 | -1) {
  return requestData<void>({
    method: "POST",
    url: `/user/club/${clubNumber}/popularity`,
    params: { accountNumber },
    data: { reviewedAccountNumber, point },
    withCredentials: true,
  });
}

export function transferClubHost( clubNumber: number, hostAccountNumber: number, targetAccountNumber: number) {
  return requestData<void>({
    method: "PUT",
    url: `/user/club/${clubNumber}/host/${targetAccountNumber}`,
    params: { hostAccountNumber },
    withCredentials: true,
  });
}
