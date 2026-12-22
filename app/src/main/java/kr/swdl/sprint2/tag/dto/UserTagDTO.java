package kr.swdl.sprint2.tag.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.ToString;

@Builder
@Getter
@ToString
public class UserTagDTO {
    private int tagNumber;
    private String tagName;
    private String color;
}
