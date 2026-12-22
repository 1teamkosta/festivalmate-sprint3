import { requestData } from "./axiosApi";
import { CustomerClubDetail } from "../types/CustomerClubDetail";

export function getClubDetail(clubNumber: number, accountNumber: number) {
  return requestData<CustomerClubDetail>({
    method: "GET",
    url: `/user/club/${clubNumber}`,
    params: { accountNumber },
    withCredentials: true,
  });

}