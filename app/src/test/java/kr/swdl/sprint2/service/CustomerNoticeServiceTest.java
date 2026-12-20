package kr.swdl.sprint2.service;

import kr.swdl.sprint2.notice.service.CustomerNoticeService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@Transactional
public class CustomerNoticeServiceTest {
    @Autowired
    private CustomerNoticeService customerNoticeService;

    @Test
    void getNoticeList(){

        Assertions.assertEquals(10, customerNoticeService.getNotices(0).getContent().size());

        System.out.println(customerNoticeService.getNotices(0).getContent());
    }

    @Test
    void getNoticeDetail(){

        Assertions.assertNotNull(customerNoticeService.getNoticeDetail(1));

        System.out.println(customerNoticeService.getNoticeDetail(11));
    }
}
