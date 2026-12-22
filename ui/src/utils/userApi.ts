import { requestData } from "./axiosApi";
import type { MyPageData } from "../types/account";
import type { Tag } from "../types/tag";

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

export function getTags() {
  return requestData<Tag[]>({
    method: "GET",
    url: "/user/selectTag", //수정예정
    withCredentials: true,
  });
}