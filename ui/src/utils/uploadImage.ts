import axios from "axios";
import { requestData } from "./axiosApi";

export async function uploadImage(file: File) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET);

  const response = await axios.post(
    `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
    formData
  );

  return response.data.secure_url;
}

export function updateProfileImage(profileImg: string) {
  return requestData<void>({
    method: "PUT",
    url: "/user/mypage/profile",
    data: { profileImg },
    withCredentials: true,
  });
}