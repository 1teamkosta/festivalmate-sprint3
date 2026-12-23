package kr.swdl.sprint2.festival.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerFestivalDTO {
    private int festivalNumber;
    private String mainTag;
    private String color;
    private String festivalName;
    private String startDate;
    private String endDate;
    private String address;
    private String imageUrl;
}
