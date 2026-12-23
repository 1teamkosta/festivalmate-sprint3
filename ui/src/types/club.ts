export type ClubPurpose = "축제메이트" | "음식메이트";

export interface ClubsProps {
  myClubs?: boolean;
  clubs: MyClubs[];
  purpose: ClubPurpose;
  onPurposeChange: (purpose: ClubPurpose) => void;
  onSearch: (keyword: string) => void;
  addLink?: string;
}

export interface MyClubQuery {
  accountNumber: number;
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
  accountNumber: number;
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
