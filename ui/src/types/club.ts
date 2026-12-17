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
