package kr.swdl.sprint2.notice.service;

import kr.swdl.sprint2.notice.dto.CustomerNoticeDTO;
import kr.swdl.sprint2.notice.dto.CustomerNoticeDetailDTO;
import kr.swdl.sprint2.notice.repository.NoticeRepository;
import kr.swdl.sprint2.notice.vo.Notice;
import kr.swdl.sprint2.util.DateFormatConvert;
import kr.swdl.sprint2.util.properties.PageProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomerNoticeService {
    private final NoticeRepository noticeRepository;
    private final PageProperties pageProperties;

    public Page<CustomerNoticeDTO> getNotices(Integer page){
        Pageable pageable = PageRequest.of(
                page == null ? 0 : page,
                pageProperties.pageSize(),
                Sort.by(Sort.Direction.DESC, "noticeNumber")
        );

        return noticeRepository.findAll(pageable).map(notice -> CustomerNoticeDTO.builder()
                .noticeNumber(notice.getNoticeNumber())
                .title(notice.getTitle())
                .inDate(DateFormatConvert.format(notice.getInDate().toString())).build());
    }

    public CustomerNoticeDetailDTO getNoticeDetail(Integer noticeNumber){
        Notice notice = noticeRepository.findById(noticeNumber).orElse(null);
        return CustomerNoticeDetailDTO.builder().noticeNumber(notice.getNoticeNumber())
                .title(notice.getTitle())
                .contents(notice.getContents())
                .inDate(DateFormatConvert.format(notice.getInDate().toString())).build();
    }
}
