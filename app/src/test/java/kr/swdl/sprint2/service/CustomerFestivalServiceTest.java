package kr.swdl.sprint2.service;

import kr.swdl.sprint2.festival.FestivalListQuery;
import kr.swdl.sprint2.festival.repository.FestivalsRepository;
import kr.swdl.sprint2.festival.service.CustomerFestivalService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@Transactional
public class CustomerFestivalServiceTest {
    @Autowired
    private CustomerFestivalService customerFestivalService;
    @Autowired
    private FestivalsRepository festivalsRepository;

    @Test
    void getFestivals(){
        Assertions.assertEquals(10,customerFestivalService.getFestivals(FestivalListQuery.builder().build()).size());
    }
    @Test
    void getFestivalDetail(){
        System.out.println(customerFestivalService.getFestival(141105,25));
    }
    @Test
    void addFestivalLikes(){
        customerFestivalService.addFestivalLikes(223,10);
    }
    @Test
    void delFestivalLikes(){
        customerFestivalService.addFestivalLikes(223,10);
        customerFestivalService.delFestivalLikes(223,10);
        customerFestivalService.addFestivalLikes(223,10);
    }
    @Test
    void addFestivalReviews(){
        customerFestivalService.addFestivalReviews(1,223,10);
        System.out.println(festivalsRepository.getFestivalReview(223,10));
    }
    @Test
    void delFestivalReviews(){
        customerFestivalService.addFestivalReviews(1,223,10);
        customerFestivalService.delFestivalReviews(223,10);
        customerFestivalService.addFestivalReviews(1,223,10);
    }
    @Test
    void getTags(){
        System.out.println(customerFestivalService.getTags());
    }
}
