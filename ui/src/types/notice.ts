import axios from 'axios';

export interface Notice {
  noticeNumber: number;
  title?: string;
  inDate?: string;
  contents?: string;
  author?: number;
}

export const getNotices = (page: number) =>
    axios.get<{content: Notice[]; last: boolean}>('/api/notices', { params: { page } });

export const getNotice = (noticeNumber: number) =>
    axios.get<Notice>(`/api/notices/${noticeNumber}`);
