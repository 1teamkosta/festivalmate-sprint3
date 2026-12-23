package kr.swdl.sprint2.club.dto;

import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class ClubMemberReviewRequestDTO {
    private int reviewedAccountNumber;
    private int point;

}
