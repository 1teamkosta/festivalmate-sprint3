package kr.swdl.sprint2.club.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ClubMemberReviewRequestDTO {
    private int ReviewedAccountNumber;
    private int point;

}
