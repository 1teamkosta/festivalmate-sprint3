package kr.swdl.sprint2.notice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CustomerNoticeDTO {
    private Integer noticeNumber;
    private String title;
    private String inDate;
}
