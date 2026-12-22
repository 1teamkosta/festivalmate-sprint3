export interface Notice {
  noticeNumber: number;
  title?: string;
  inDate?: string;
  contents?: string;
  author?: number;
}

export interface NoticePage {
  content: Notice[];
  last: boolean;
}