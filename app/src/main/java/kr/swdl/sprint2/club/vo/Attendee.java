package kr.swdl.sprint2.club.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Attendee {
        private int attendeeId;
        private int attendeeRole;
        private int clubNumber;
        private int accountNumber;
        private String nickname;
        private Integer isKick;
//        private String profileImage;
        private int popularity;
}
