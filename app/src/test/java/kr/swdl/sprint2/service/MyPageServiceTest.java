package kr.swdl.sprint2.service;

import kr.swdl.sprint2.user.dto.MyPageDTO;
import kr.swdl.sprint2.user.service.MyPageService;
import lombok.extern.log4j.Log4j2;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@Log4j2
@SpringBootTest
public class MyPageServiceTest {
    @Autowired
    MyPageService myPageService;
    
    @Test
    void getMyPage() {
        MyPageDTO dto = myPageService.getMyPage(2);
        Assertions.assertNotNull(dto);

        log.info("nickname: {}", dto.getNickname());
        log.info("인기도: {}", dto.getPopularity());
        dto.getMyTags().forEach(tags -> log.info("tags: {}", tags));
        dto.getLikeFestivals().forEach(tags -> log.info("like: {}", tags));
        dto.getReviewFestivals().forEach(tags -> log.info("review: {}", tags));

    }
}
