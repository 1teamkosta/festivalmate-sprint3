package kr.swdl.sprint2.festival.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerFestivalDetailDTO {
    private int festivalNumber;
    private String mainTag;
    private String color;
    private String festivalName;
    private String startDate;
    private String endDate;
    private int progressStatus;
    private String address;
    private String contents;
    private String imageUrl;
    private List<FestivalTagDTO> addTag;
    private Integer festivalLike;
    private Integer festivalreview;

}
