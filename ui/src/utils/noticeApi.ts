import type { Notice, NoticePage } from "../types/notice";
import { requestData } from "./axiosApi";

export function getNotices(page: number) {
    return requestData<NoticePage>({
        method: "GET",
        url: "/notices",
        params: { page },
    })
}

export function getNotice(noticeNumber: number) {
    return requestData<Notice>({
        method: "GET",
        url: `/notices/${noticeNumber}`,
    })
}