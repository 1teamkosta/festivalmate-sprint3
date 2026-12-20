package kr.swdl.sprint2.notice.dto;

import lombok.*;

@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor

public class CustomerNoticeDetailDTO {
    private Integer noticeNumber;
    private String title;
    private String contents;
    private String inDate;
}
