import axios from 'axios';

interface NoticeList {
    noticeNumber: number;
    title: string;
    inDate: string;
}

interface NoticeDetail extends NoticeList {
    contents: string;
}

export const getNotices = (page: number) =>
    axios.get<{content: NoticeList[]; last: boolean}>('/api/notices', { params: { page } });

export const getNotice = (noticeNumber: number) =>
    axios.get<NoticeDetail>(`/api/notices/${noticeNumber}`);

export type { NoticeList, NoticeDetail };