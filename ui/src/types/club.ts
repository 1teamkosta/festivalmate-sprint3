export interface Club {
  clubNumber: number;
  clubName?: string;
  purpose?: string;
  meetingDate?: string;
  createdAt?: string;
  status?: number;
  contents?: string | null;
  maxCount?: number;
  curCount?: number;
  festivalNumber?: number;
}

export type ClubPurpose = "축제메이트" | "음식메이트";

export interface ClubsProps {
  myClubs?: boolean;
  clubs: MyClubs[];
  purpose: ClubPurpose;
  onPurposeChange: (purpose: ClubPurpose) => void;
  onSearch: (keyword: string) => void;
  addLink?: string;
  // [추가] 모임 생성 페이지로 전달할 축제 정보(state)
  addState?: {
    festivalNumber?: number;
    festivalName?: string;
  };
}

export interface MyClubQuery {
  // [수정] 백엔드가 JWT에서 회원번호를 추출하므로 accountNumber 제거
  purpose?: ClubPurpose;
  keyword?: string;
  page?: number;
}

export interface MyClubs {
  clubNumber: number;
  clubName?: string;
  meetingDate?: string;
  maxCount?: number;
  curCount?: number;
  festivalNumber?: number;
}

export interface PageResponse<T> {
  list: T[];
  pageNum: number;
  pageSize: number;
  total: number;
  pages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ClubRequest {
  festivalNumber: number;
  // [수정] 백엔드가 JWT에서 회원번호를 추출하므로 accountNumber 제거
  purpose: ClubPurpose;
  clubName: string;
  meetingDate: string;
  contents: string;
  maxCount: number;
}

export interface ClubsFormProps {
 edit?: boolean;
  festivalNumber: number;
  festivalName?: string;
  initialData?: Partial<ClubRequest>;
  onSubmit: (request: ClubRequest) => void | Promise<void>;
}
