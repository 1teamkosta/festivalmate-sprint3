package kr.swdl.sprint2.user.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MyFestivalDTO {
    private int festivalNumber;
    private String festivalName;
    private String startDate;
    private String endDate;
    private String address;
    private String imageUrl;
    private String tagName;
    private String color;
}
