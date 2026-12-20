export interface Account {
  accountNumber: number;
  accountRole?: number;
  id?: string;
  password?: string;
  nickname?: string;
  email?: string | null;
  popularity?: number | null;
  inDate?: string;
  status?: number;
  profileImage?: string | null;
}
