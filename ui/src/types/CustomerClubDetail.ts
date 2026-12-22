import type { Club } from "./club";

export interface CustomerClubDetail extends Club {
  festivalName: string;
  accountNumber: number;
  attendRole: string;
  customerClubAttendeeDTO: CustomerClubAttendee[];
}

export interface CustomerClubAttendee {
  attendeeRole: number;
  accountNumber: number;
  nickname: string;
  isKick: number | null;
  popularity: number;
}