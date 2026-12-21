package kr.swdl.sprint2.notice.controller;

import kr.swdl.sprint2.notice.dto.CustomerNoticeDTO;
import kr.swdl.sprint2.notice.dto.CustomerNoticeDetailDTO;
import kr.swdl.sprint2.notice.service.CustomerNoticeService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class CustomerNoticeRestController {
    private final CustomerNoticeService customerNoticeService;

    @GetMapping("/notices")
    public Page<CustomerNoticeDTO> getNotices(Integer page){
        return customerNoticeService.getNotices(page);
    }
    @GetMapping("/notices/{noticeNumber}")
    public CustomerNoticeDetailDTO getNoticeDetail(@PathVariable Integer noticeNumber){
        return customerNoticeService.getNoticeDetail(noticeNumber);
    }
}
