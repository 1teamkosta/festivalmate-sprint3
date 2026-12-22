import { requestData } from "./axiosApi";
import type { MyPageData } from "../types/account";

export function getMyPage() {
  return requestData<MyPageData>({
    method: "GET",
    url: "/user/mypage",
    withCredentials: true,
  });
}

export function updateNickname(nickname: string) {
  return requestData<void>({
    method: "PUT",
    url: "/user/mypage/nickname",
    data: { nickname },
    withCredentials: true,
  });
}

export function updateSelectTag(tagNumbers: number[]) {
  return requestData<void>({
    method: "PUT",
    url: "/user/mypage/selectTag",
    data: tagNumbers,
    withCredentials: true,
  });
}