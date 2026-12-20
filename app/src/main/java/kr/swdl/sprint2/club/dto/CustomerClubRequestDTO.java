package kr.swdl.sprint2.club.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;

import java.sql.Timestamp;

@Getter
@NoArgsConstructor
public class CustomerClubRequestDTO {
    private int festivalNumber;
    private String clubName;
    private String purpose;
    private Timestamp meetingDate;
    private String contents;
    private int maxCount;
}
