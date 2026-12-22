package kr.swdl.sprint2.user.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
public class MyPageDTO {
    private int accountNumber;
    private String nickname;
    private int popularity;
    private String profileImage;
    private List<MyFestivalDTO> likeFestivals;
    private List<MyFestivalDTO> reviewFestivals;
    private List<MyTagDTO> myTags;
}
