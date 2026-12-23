package kr.swdl.sprint2.club.dto;

import lombok.Builder;
import lombok.Data;

import java.sql.Timestamp;

@Data
@Builder

public class CustomerClubDTO {
    private int clubNumber;
    private int status;
    private int festivalNumber;
    private String festivalName;
    private String clubName;
    private String purpose;
    private String createdAt;
    private int accountNumber;
    private int maxCount;
    private int curCount;
    private String meetingDate;
}
