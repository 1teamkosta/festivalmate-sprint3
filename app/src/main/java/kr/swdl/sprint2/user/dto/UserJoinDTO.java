package kr.swdl.sprint2.user.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserJoinDTO {
    private String id;
    private String password;
    private int accountRole;
    private String nickname;
    private String email;
}
