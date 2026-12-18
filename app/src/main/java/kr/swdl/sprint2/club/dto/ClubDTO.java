package kr.swdl.sprint2.club.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ClubDTO {
    private int clubNumber;
    private int status;
    private int festivalNumber;
    private String festivalName;
    private String clubName;
    private String purpose;
    private String createdAt;
    private String nickname;
    private int accountNumber;
}