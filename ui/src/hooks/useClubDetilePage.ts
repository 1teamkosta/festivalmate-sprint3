import { useEffect, useState } from "react";
import type { ClubDetail } from "../types/ClubDetail";
import { deleteClub, getClubDetail, joinClub, kickClubAttendee, 
  leaveClub, updateAttendeePopularity, transferClubHost} from "../utils/clubDetailApi";
import { getMyPage } from "../utils/userApi";

export function useClubDetail(clubNumber: number) {
  const [club, setClub] = useState<ClubDetail | null>(null);
  const [myAccountNumber, setMyAccountNumber] = useState(0);
  const [message, setMessage] = useState("모임 정보를 불러오는 중이에요.");

  useEffect(() => {
    async function loadPage() {
      try {
        const myPage = await getMyPage();
        const clubDetail = await getClubDetail(clubNumber, myPage.accountNumber);

        setMyAccountNumber(myPage.accountNumber);
        setClub(clubDetail);
        if (!clubDetail) setMessage("모임을 찾을 수 없어요.");
      } catch {
        setMessage("모임 정보를 불러오지 못했어요.");
      }
    }

    loadPage();
  }, [clubNumber]);


  async function reloadClub() {
    const clubDetail = await getClubDetail(clubNumber, myAccountNumber);
    setClub(clubDetail);
  }

  async function join() {
    await joinClub(clubNumber, myAccountNumber);
    await reloadClub();
  }

  async function leave() {
    await leaveClub(clubNumber, myAccountNumber);
  }

  async function removeClub() {
    await deleteClub(clubNumber);
  }

  async function kickAttendee(targetAccountNumber: number) {
    await kickClubAttendee(clubNumber, myAccountNumber, targetAccountNumber);
    await reloadClub();
  }

  async function transferHost(targetAccountNumber: number) {
    await transferClubHost(clubNumber, myAccountNumber, targetAccountNumber);
    await reloadClub();
  }

  async function updatePopularity(targetAccountNumber: number, point: 1 | -1) {
    await updateAttendeePopularity(clubNumber, myAccountNumber, targetAccountNumber, point);
    await reloadClub();
  }

  return {
    club, myAccountNumber, message, join, leave,
    removeClub, kickAttendee, transferHost, updatePopularity,
  };
}
