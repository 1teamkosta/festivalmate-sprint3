import { requestData } from "./axiosApi";
import type { MyPageData } from "../types/account";
import type { Tag } from "../types/tag";

export function getMyPage() {
  return requestData<MyPageData>({
    method: "GET",
    url: "/user/mypage",

  });
}

export function updateNickname(nickname: string) {
  return requestData<void>({
    method: "PUT",
    url: "/user/mypage/nickname",
    data: { nickname },
  });
}

export function updateSelectTag(tagNumbers: number[]) {
  return requestData<void>({
    method: "PUT",
    url: "/user/mypage/selectTag",
    data: tagNumbers,
  });
}

export function getTags() {
  return requestData<Tag[]>({
    method: "GET",
    url: "/user/tags", //수정예정
  });
}