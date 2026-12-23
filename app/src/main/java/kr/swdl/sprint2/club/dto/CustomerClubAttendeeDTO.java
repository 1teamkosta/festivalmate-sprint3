package kr.swdl.sprint2.club.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CustomerClubAttendeeDTO {
    private int attendeeRole;
    private int accountNumber;
    private String nickname;
    private Integer isKick;
    private int popularity;
}
