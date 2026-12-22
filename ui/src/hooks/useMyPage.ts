import { useEffect, useState } from "react";
import { getMyPage, updateNickname } from "../utils/userApi";
import type { MyPageData } from "../types/account";
import { updateProfileImage } from "../utils/uploadImage";

export function useMyPage() {
  const [myPage, setMyPage] = useState<MyPageData | null>(null);
  useEffect(() => {
    getMyPage().then(setMyPage);
  }, []);

  async function saveNickname(nickname: string) {
    await updateNickname(nickname);
    setMyPage(page => page ? { ...page, nickname } : page);
  }

  async function saveProfileImage(imageUrl: string) {
    await updateProfileImage(imageUrl);
    setMyPage(page => page ? { ...page, profileImage: imageUrl } : page);
  }

  return { myPage, saveNickname, saveProfileImage };
}