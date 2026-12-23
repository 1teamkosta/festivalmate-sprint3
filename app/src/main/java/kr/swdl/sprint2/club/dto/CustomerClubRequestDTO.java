package kr.swdl.sprint2.club.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.sql.Timestamp;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CustomerClubRequestDTO {
    private int festivalNumber;
    private String clubName;
    private String purpose;
    private Timestamp meetingDate;
    private String contents;
    private int maxCount;
}
