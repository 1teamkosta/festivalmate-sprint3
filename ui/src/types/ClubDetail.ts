export interface ClubDetail{
  festivalName: string;
  accountNumber: number;
  attendRole: string;
  customerClubAttendeeDTO: ClubAttendee[];
}

export interface ClubAttendee {
  attendeeRole: number;
  accountNumber: number;
  nickname: string;
  isKick: number | null;
  popularity: number;
  profileImage?: string | null;
}
