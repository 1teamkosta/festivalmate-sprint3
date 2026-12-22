package kr.swdl.sprint2.user.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MyTagDTO {
    private int tagNumber;
    private String tagName;
    private String color;
}
