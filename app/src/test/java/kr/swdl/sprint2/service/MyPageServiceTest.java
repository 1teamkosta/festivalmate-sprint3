package kr.swdl.sprint2.service;

import kr.swdl.sprint2.user.dto.MyPageDTO;
import kr.swdl.sprint2.user.service.MyPageService;
import lombok.extern.log4j.Log4j2;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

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
        log.info("프로필사진: {}", dto.getProfileImage());
        dto.getMyTags().forEach(tags -> log.info("tags: {}", tags));
        dto.getLikeFestivals().forEach(tags -> log.info("like: {}", tags));
        dto.getReviewFestivals().forEach(tags -> log.info("review: {}", tags));

    }
    @Transactional
    @Test
    void setProfileImage() {
        MyPageDTO dto = myPageService.getMyPage(2);
        Assertions.assertNotNull(dto);

        dto.setProfileImage("test");
        log.info("수정된 이미지 사진: {}", dto.getProfileImage());
    }
}
