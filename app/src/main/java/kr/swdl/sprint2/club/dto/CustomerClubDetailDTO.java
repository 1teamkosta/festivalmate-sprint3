package kr.swdl.sprint2.club.dto;

import lombok.Builder;
import lombok.Data;

import java.sql.Timestamp;
import java.util.List;

@Data
@Builder

public class CustomerClubDetailDTO{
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
    private String contents;
    private String attendRole;
    private List<CustomerClubAttendeeDTO> customerClubAttendeeDTO;

}